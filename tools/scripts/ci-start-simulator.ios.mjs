#!/usr/bin/env node
/**
 * Ensures an available iOS Simulator exists, erases it, and boots it for CI.
 * Writes SIMULATOR_UDID to $GITHUB_ENV when running in GitHub Actions.
 *
 * Usage: node tools/scripts/ci-start-simulator.ios.mjs [--dry-run]
 */
import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';

const STANDARD_IOS_RUNTIME = /^com\.apple\.CoreSimulator\.SimRuntime\.iOS-\d+-\d+$/;
const PREFERRED_MODELS = ['iPhone 18 Pro', 'iPhone 17 Pro', 'iPhone 16 Pro'];
const dryRun = process.argv.includes('--dry-run');

function sortNewest(a, b) {
	return b.localeCompare(a, undefined, { numeric: true });
}

function simctl(args, { ignoreError = false, inherit = false } = {}) {
	try {
		return execFileSync('xcrun', ['simctl', ...args], {
			encoding: 'utf8',
			stdio: inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
		});
	} catch (error) {
		if (ignoreError) {
			return '';
		}
		throw error;
	}
}

function simctlJson(args) {
	return JSON.parse(simctl(['list', '--json', ...args]));
}

function pickExistingSimulator() {
	const { devices = {} } = simctlJson(['devices', 'available']);
	const allIosKeys = Object.keys(devices).filter((key) => key.includes('SimRuntime.iOS-'));
	const runtimeKeys = [...allIosKeys.filter((key) => STANDARD_IOS_RUNTIME.test(key)).sort(sortNewest), ...allIosKeys.filter((key) => !STANDARD_IOS_RUNTIME.test(key)).sort(sortNewest)];

	for (const runtime of runtimeKeys) {
		const candidates = (devices[runtime] || []).filter((device) => device.isAvailable !== false && /^iPhone/.test(device.name));
		for (const model of PREFERRED_MODELS) {
			const match = candidates.find((device) => device.name === model);
			if (match) {
				return { udid: match.udid, name: match.name, runtime };
			}
		}
		if (candidates.length) {
			const match = candidates[0];
			return { udid: match.udid, name: match.name, runtime };
		}
	}

	return null;
}

function createSimulator() {
	const { runtimes: rawRuntimes = [] } = simctlJson(['runtimes', 'available']);
	const iosRuntimes = rawRuntimes.filter((runtime) => runtime.isAvailable && runtime.identifier.includes('SimRuntime.iOS-'));
	const runtimes = [...iosRuntimes.filter((runtime) => STANDARD_IOS_RUNTIME.test(runtime.identifier)).sort((a, b) => sortNewest(a.version, b.version)), ...iosRuntimes.filter((runtime) => !STANDARD_IOS_RUNTIME.test(runtime.identifier)).sort((a, b) => sortNewest(a.version, b.version))];

	if (!runtimes.length) {
		throw new Error('No available iOS simulator runtimes found');
	}

	const runtime = runtimes[0];
	const supported = (runtime.supportedDeviceTypes || []).filter((type) => type.productFamily === 'iPhone' || /^iPhone/.test(type.name));

	let deviceType = null;
	for (const model of PREFERRED_MODELS) {
		deviceType = supported.find((type) => type.name === model);
		if (deviceType) {
			break;
		}
	}
	if (!deviceType) {
		deviceType = supported[0];
	}
	if (!deviceType) {
		throw new Error(`No supported iPhone device types for runtime ${runtime.identifier}`);
	}

	if (dryRun) {
		return { udid: '<dry-run>', name: deviceType.name, runtime: runtime.identifier, created: true };
	}

	const udid = simctl(['create', 'CI iPhone', deviceType.identifier, runtime.identifier]).trim();
	return { udid, name: deviceType.name, runtime: runtime.identifier, created: true };
}

async function main() {
	const existing = pickExistingSimulator();
	const target = existing || createSimulator();

	console.log(`${target.created ? 'Created' : 'Picked'} simulator: ${target.name} (${target.runtime}) [${target.udid}]`);

	if (dryRun) {
		return;
	}

	if (process.env.GITHUB_ENV) {
		appendFileSync(process.env.GITHUB_ENV, `SIMULATOR_UDID=${target.udid}\n`);
	}

	simctl(['shutdown', target.udid], { ignoreError: true });
	simctl(['erase', target.udid], { inherit: true });

	try {
		simctl(['boot', target.udid], { inherit: true });
	} catch {
		console.log('Initial simulator boot failed; retrying after 30s...');
		await delay(30_000);
		simctl(['boot', target.udid], { inherit: true });
	}

	simctl(['bootstatus', target.udid, '-b'], { inherit: true });
}

main().catch((error) => {
	console.error(error?.message || error);
	process.exit(1);
});
