import * as TKUnit from '../../tk-unit';
import * as helper from '../../ui-helper';
import { AnimationPromise, AnimationDefinition, Animation, CoreTypes, PercentLength, Label, StackLayout, View, Color, KeyframeAnimation, KeyframeAnimationInfo } from '@nativescript/core';

// >> animation-require
// import * as animation from '@nativescript/core/ui/animation';
// << animation-require

export function tearDown() {
	Animation.rejectOnCancel = false;
}

function rejectingOnCancel(done: (e?: any) => void): (e?: any) => void {
	Animation.rejectOnCancel = true;

	return (e?: any) => {
		Animation.rejectOnCancel = false;
		done(e);
	};
}

function prepareTest(parentHeight?: number, parentWidth?: number): Label {
	const mainPage = helper.getCurrentPage();
	const label = new Label();
	label.text = 'label';

	const stackLayout = new StackLayout();
	// optionally size the parent extent to make assertions about percentage values
	if (parentHeight !== undefined) {
		stackLayout.height = PercentLength.parse(parentHeight + '');
	}
	if (parentWidth !== undefined) {
		stackLayout.width = PercentLength.parse(parentWidth + '');
	}
	stackLayout.addChild(label);
	mainPage.content = stackLayout;
	TKUnit.waitUntilReady(() => label.isLoaded);

	return label;
}

export function test_AnimatingProperties(done) {
	const label = prepareTest();

	// >> animation-properties
	label
		.animate({
			opacity: 0.75,
			backgroundColor: new Color('Red'),
			translate: { x: 100, y: 100 },
			scale: { x: 2, y: 2 },
			rotate: 180,
			duration: 5,
			delay: 10,
			iterations: 3,
			curve: CoreTypes.AnimationCurve.easeIn,
		})
		.then(() => {
			//console.log("Animation finished.");
			// >> (hide)
			assertIOSNativeTransformIsCorrect(label);
			done();
			// << (hide)
		})
		.catch((e) => {
			console.log(e.message);
			// >> (hide)
			done(e);
			// << (hide)
		});
	// << animation-properties
}

export function test_PlayRejectsWhenAlreadyPlayingAnimation(done) {
	const label = prepareTest();

	const animation = label.createAnimation({ translate: { x: 100, y: 100 }, duration: 5 });

	animation.play();
	animation.play().then(
		() => {
			// should never get here
			throw new Error('Already playing.');
		},
		(e) => {
			TKUnit.assert(animation.isPlaying === true, "animation.isPlaying should be true since it's currently playing.");
			if (e === 'Animation is already playing.') {
				done();
			}
		},
	);
}

export function test_CancelIgnoredWhenNotPlayingAnimation() {
	const label = prepareTest();

	const animation = label.createAnimation({ translate: { x: 100, y: 100 }, duration: 5 });
	animation.cancel(); // should not throw
	TKUnit.assert(!animation.isPlaying, 'animation.isPlaying should be falsey since it was never played.');
}

export function test_CancellingAnimation(done) {
	// >> (hide)
	done = rejectingOnCancel(done);
	// << (hide)
	const label = prepareTest();

	// >> animation-cancel
	const animation1 = label.createAnimation({ translate: { x: 100, y: 100 }, duration: 5 });

	animation1
		.play()
		.then(() => {
			//console.log("Animation finished");
			// >> (hide)
			throw new Error('Cancelling Animation - Should not be in the Promise Then()');
			// << (hide)
		})
		.catch((e) => {
			//console.log("Animation cancelled");
			// >> (hide)
			if (!e) {
				done(new Error('Cancel path did not have proper error'));
			} else if (e.name === 'AbortError') {
				done();
			} else {
				done(e);
			}
			// << (hide)
		});
	animation1.cancel();
	// << animation-cancel
}

export function test_CancellingAnimate(done) {
	// >> (hide)
	done = rejectingOnCancel(done);
	// << (hide)
	const label = prepareTest();

	// >> animation-cancel2
	const animation1 = label
		.animate({ translate: { x: 100, y: 100 }, duration: 5 })
		.then(() => {
			//console.log("Animation finished");
			// >> (hide)
			throw new Error('Cancelling Animate - Should not be in Promise Then()');
			// << (hide)
		})
		.catch((e) => {
			//console.log("Animation cancelled");
			// >> (hide)
			if (!e) {
				done(new Error('Cancel path did not have proper error'));
			} else if (e.name === 'AbortError') {
				done();
			} else {
				done(e);
			}
			// << (hide)
		});
	(<AnimationPromise>animation1).cancel();
	// << animation-cancel2
}

export function test_ChainingAnimations(done) {
	const label = prepareTest();

	// >> animation-chaining
	let duration = 300;
	// >> (hide)
	duration = 5;
	// << (hide)
	label
		.animate({ opacity: 0, duration: duration })
		.then(() => label.animate({ opacity: 1, duration: duration }))
		.then(() => label.animate({ translate: { x: 200, y: 200 }, duration: duration }))
		.then(() => label.animate({ translate: { x: 0, y: 0 }, duration: duration }))
		.then(() => label.animate({ scale: { x: 5, y: 5 }, duration: duration }))
		.then(() => label.animate({ scale: { x: 1, y: 1 }, duration: duration }))
		.then(() => label.animate({ rotate: 180, duration: duration }))
		.then(() => label.animate({ rotate: 0, duration: duration }))
		.then(() => {
			//console.log("Animation finished");
			// >> (hide)
			assertIOSNativeTransformIsCorrect(label);
			done();
			// << (hide)
		})
		.catch((e) => {
			console.log(e.message);
			// >> (hide)
			done(e);
			// << (hide)
		});
	// << animation-chaining
}

export function test_ReusingAnimations(done) {
	const label = prepareTest();

	// >> animation-reusing
	const animation1 = label.createAnimation({ translate: { x: 100, y: 100 }, duration: 5 });
	const animation2 = label.createAnimation({ translate: { x: 0, y: 0 }, duration: 5 });

	animation1
		.play()
		.then(() => animation2.play())
		.then(() => animation1.play())
		.then(() => animation2.play())
		.then(() => animation1.play())
		.then(() => animation2.play())
		.then(() => {
			//console.log("Animation finished");
			// >> (hide)
			assertIOSNativeTransformIsCorrect(label);
			done();
			// << (hide)
		})
		.catch((e) => {
			console.log(e.message);
			// >> (hide)
			done(e);
			// << (hide)
		});
	// << animation-reusing
}

export function test_AnimatingMultipleViews(done) {
	const mainPage = helper.getCurrentPage();
	const label1 = new Label();
	label1.text = 'label1';
	const label2 = new Label();
	label2.text = 'label2';
	const label3 = new Label();
	label3.text = 'label3';
	const stackLayout = new StackLayout();
	stackLayout.addChild(label1);
	stackLayout.addChild(label2);
	stackLayout.addChild(label3);
	mainPage.content = stackLayout;
	TKUnit.waitUntilReady(() => label3.isLoaded);

	// >> animation-multiple-views
	const animations: Array<AnimationDefinition> = [
		{ target: label1, translate: { x: 200, y: 200 }, duration: 5, delay: 0 },
		{ target: label2, translate: { x: 200, y: 200 }, duration: 5, delay: 2 },
		{ target: label3, translate: { x: 200, y: 200 }, duration: 5, delay: 4 },
	];
	const a = new Animation(animations);
	a.play()
		.then(() => {
			//console.log("Animations finished");
			// >> (hide)
			assertIOSNativeTransformIsCorrect(label1);
			assertIOSNativeTransformIsCorrect(label2);
			assertIOSNativeTransformIsCorrect(label3);
			done();
			// << (hide)
		})
		.catch((e) => {
			console.log(e.message);
			// >> (hide)
			done(e);
			// << (hide)
		});
	// << animation-multiple-views
}

export function test_AnimateOpacity(done) {
	const label = prepareTest();

	label
		.animate({ opacity: 0.75, duration: 5 })
		.then(() => {
			TKUnit.assertEqual(label.opacity, 0.75, 'label.opacity');
			done();
		})
		.catch((e) => {
			done(e);
		});
}

export function test_AnimateOpacity_ShouldThrow_IfNotNumber() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ opacity: <any>'0.75' });
		}, 'Setting opacity to a non number should throw.');
	});
}

export function test_AnimateDelay_ShouldThrow_IfNotNumber() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ delay: <any>'1' });
		}, 'Setting delay to a non number should throw.');
	});
}

export function test_AnimateDuration_ShouldThrow_IfNotNumber() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ duration: <any>'1' });
		}, 'Setting duration to a non number should throw.');
	});
}

export function test_AnimateIterations_ShouldThrow_IfNotNumber() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ iterations: <any>'1' });
		}, 'Setting iterations to a non number should throw.');
	});
}

export function test_AnimateRotate_ShouldThrow_IfNotNumber() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ rotate: <any>'1' });
		}, 'Setting rotate to a non number should throw.');
	});
}

export function test_AnimateScale_ShouldThrow_IfNotPair() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ scale: <any>'1' });
		}, 'Setting scale to a non Pair should throw.');
	});
}

export function test_AnimateTranslate_ShouldThrow_IfNotPair() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ translate: <any>'1' });
		}, 'Setting translate to a non Pair should throw.');
	});
}

export function test_AnimateBackgroundColor_ShouldThrow_IfNotValidColorStringOrColor() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ backgroundColor: <any>'test' });
		}, 'Setting backgroundColor to a not valid color string or Color should throw.');
	});
}

export function test_AnimateBackgroundColor(done) {
	const label = prepareTest();
	const red = new Color('Red');

	label
		.animate({ backgroundColor: red, duration: 5 })
		.then(() => {
			TKUnit.assert((<Color>label.backgroundColor).equals(red));
			done();
		})
		.catch((e) => {
			done(e);
		});
}

export function test_AnimateBackgroundColor_FromString(done) {
	const label = prepareTest();
	const expected = 'Red';
	const clr = new Color(expected);

	label
		.animate({ backgroundColor: <any>expected, duration: 5 })
		.then(() => {
			TKUnit.assert((<Color>label.backgroundColor).equals(clr));
			done();
		})
		.catch((e) => {
			done(e);
		});
}

export function test_AnimateTranslate(done) {
	const label = prepareTest();

	label
		.animate({ translate: { x: 100, y: 200 }, duration: 5 })
		.then(() => {
			TKUnit.assertEqual(label.translateX, 100, 'label.translateX');
			TKUnit.assertEqual(label.translateY, 200, 'label.translateY');
			assertIOSNativeTransformIsCorrect(label);
			done();
		})
		.catch((e) => {
			done(e);
		});
}

export function test_AnimateScale(done) {
	const label = prepareTest();

	label
		.animate({ scale: { x: 2, y: 3 }, duration: 5 })
		.then(() => {
			TKUnit.assertEqual(label.scaleX, 2, 'label.scaleX');
			TKUnit.assertEqual(label.scaleY, 3, 'label.scaleY');
			assertIOSNativeTransformIsCorrect(label);
			done();
		})
		.catch((e) => {
			done(e);
		});
}

export function test_AnimateRotate(done) {
	const label = prepareTest();

	label
		.animate({ rotate: 123, duration: 5 })
		.then(() => {
			TKUnit.assertEqual(label.rotate, 123, 'label.rotate');
			assertIOSNativeTransformIsCorrect(label);
			done();
		})
		.catch((e) => {
			done(e);
		});
}

// On Android a `then` runs inside the animator's end callback, where waitUntilReady never gets another frame
function leaveAnimationCallback(): Promise<void> {
	return new Promise((resolve) => TKUnit.scheduleRunnerStep(resolve, 0));
}

function animateExtentAndAssertExpected(along: 'height' | 'width', value: CoreTypes.PercentLengthType, pixelExpected: CoreTypes.PercentLengthType): Promise<void> {
	function pretty(val) {
		return JSON.stringify(val, null, 2);
	}
	const parentExtent = 200;
	const height = along === 'height' ? parentExtent : undefined;
	const width = along === 'height' ? undefined : parentExtent;
	const props = {
		duration: 5,
		[along]: value,
	};
	let label: Label;

	return leaveAnimationCallback()
		.then(() => {
			label = prepareTest(height, width);

			return label.animate(props);
		})
		.then(() => {
			const observedString: string = PercentLength.convertToString(label[along]);
			const inputString: string = PercentLength.convertToString(value);
			TKUnit.assertEqual(observedString, inputString, `PercentLength.convertToString(${pretty(value)}) should be "${inputString}" but is "${observedString}"`);
			// assert that the animated view"s calculated pixel extent matches the expected pixel value
			const observedNumber: number = PercentLength.toDevicePixels(label[along], parentExtent, parentExtent);
			const expectedNumber: number = PercentLength.toDevicePixels(pixelExpected, parentExtent, parentExtent);
			TKUnit.assertEqual(observedNumber, expectedNumber, `PercentLength.toDevicePixels(${inputString}) should be "${expectedNumber}" but is "${observedNumber}"`);

			assertIOSNativeTransformIsCorrect(label);
		});
}

export function test_AnimateExtent_Should_ResolvePercentageStrings(done) {
	let promise: Promise<any> = Promise.resolve();
	const pairs: [string, string][] = [
		['100%', '200px'],
		['50%', '100px'],
		['25%', '50px'],
		['-25%', '-50px'],
		['-50%', '-100px'],
		['-100%', '-200px'],
	];
	pairs.forEach((pair) => {
		const input = PercentLength.parse(pair[0]);
		const expected = PercentLength.parse(pair[1]);
		promise = promise.then(() => {
			return animateExtentAndAssertExpected('height', input, expected);
		});
		promise = promise.then(() => {
			return animateExtentAndAssertExpected('width', input, expected);
		});
	});
	promise.then(() => done()).catch(done);
}

export function test_AnimateExtent_Should_AcceptStringPixelValues(done) {
	let promise: Promise<any> = Promise.resolve();
	const pairs: [string, number][] = [
		['100px', 100],
		['50px', 50],
	];
	pairs.forEach((pair) => {
		const input = PercentLength.parse(pair[0]);
		const expected = {
			unit: 'px',
			value: pair[1],
		} as CoreTypes.PercentLengthType;
		promise = promise.then(() => {
			return animateExtentAndAssertExpected('height', input, expected);
		});
		promise = promise.then(() => {
			return animateExtentAndAssertExpected('width', input, expected);
		});
	});
	promise.then(() => done()).catch(done);
}

export function test_AnimateExtent_Should_AcceptNumberValuesAsDip(done) {
	let promise: Promise<any> = Promise.resolve();
	const inputs: any[] = [200, 150, 100, 50, 0];
	inputs.forEach((value) => {
		const parsed = PercentLength.parse(value);
		promise = promise.then(() => {
			return animateExtentAndAssertExpected('height', parsed, parsed);
		});
		promise = promise.then(() => {
			return animateExtentAndAssertExpected('width', parsed, parsed);
		});
	});
	promise.then(() => done()).catch(done);
}

export function test_AnimateExtent_Should_ThrowIfCannotParsePercentLength() {
	const label = new Label();
	helper.buildUIAndRunTest(label, (views: Array<View>) => {
		TKUnit.assertThrows(() => {
			label.animate({ width: '-frog%' });
		}, 'Invalid percent string should throw');
		TKUnit.assertThrows(() => {
			label.animate({ height: '-frog%' });
		}, 'Invalid percent string should throw');
	});
}

export function test_AnimateTranslateScaleAndRotateSimultaneously(done) {
	const label = prepareTest();

	label
		.animate({
			translate: { x: 100, y: 200 },
			scale: { x: 2, y: 3 },
			rotate: 123,
			duration: 5,
		})
		.then(() => {
			TKUnit.assertEqual(label.translateX, 100, 'label.translateX');
			TKUnit.assertEqual(label.translateY, 200, 'label.translateY');
			TKUnit.assertEqual(label.scaleX, 2, 'label.scaleX');
			TKUnit.assertEqual(label.scaleY, 3, 'label.scaleY');
			TKUnit.assertEqual(label.rotate, 123, 'label.rotate');
			assertIOSNativeTransformIsCorrect(label);
			done();
		})
		.catch((e) => {
			done(e);
		});
}

export function test_AnimateTranslateScaleAndRotateSequentially(done) {
	const label = prepareTest();

	label
		.animate({ translate: { x: 100, y: 200 }, duration: 5 })
		.then(() => {
			TKUnit.assertEqual(label.translateX, 100, 'label.translateX');
			TKUnit.assertEqual(label.translateY, 200, 'label.translateY');
			assertIOSNativeTransformIsCorrect(label);

			return label.animate({ scale: { x: 2, y: 3 }, duration: 5 });
		})
		.then(() => {
			TKUnit.assertEqual(label.translateX, 100, 'label.translateX');
			TKUnit.assertEqual(label.translateY, 200, 'label.translateY');
			TKUnit.assertEqual(label.scaleX, 2, 'label.scaleX');
			TKUnit.assertEqual(label.scaleY, 3, 'label.scaleY');
			assertIOSNativeTransformIsCorrect(label);

			return label.animate({ rotate: 123, duration: 5 });
		})
		.then(() => {
			TKUnit.assertEqual(label.translateX, 100, 'label.translateX');
			TKUnit.assertEqual(label.translateY, 200, 'label.translateY');
			TKUnit.assertEqual(label.scaleX, 2, 'label.scaleX');
			TKUnit.assertEqual(label.scaleY, 3, 'label.scaleY');
			TKUnit.assertEqual(label.rotate, 123, 'label.rotate');
			assertIOSNativeTransformIsCorrect(label);
			done();
		})
		.catch((e) => {
			done(e);
		});
}

export function test_AnimationsAreAlwaysPlayed(done) {
	const label = prepareTest();

	const animation1 = label.createAnimation({ opacity: 0, duration: 5 });
	const animation2 = label.createAnimation({ opacity: 1, duration: 5 });

	animation1
		.play()
		.then(() => {
			TKUnit.assert(label.opacity === 0, `Label opacity should be 0 after first animation, actual value is ${label.opacity}.`);

			return animation2.play();
		})
		.then(() => {
			TKUnit.assert(label.opacity === 1, `Label opacity should be 1 after second animation, actual value is ${label.opacity}.`);
			done();
		})
		.catch((e) => {
			console.log(e.message);
			done(e);
		});
}

export function test_PlayPromiseIsResolvedWhenAnimationFinishes(done) {
	const label = prepareTest();

	const animation = label.createAnimation({ opacity: 0, duration: 5 });

	animation.play().then(
		function onResolved() {
			TKUnit.assert(animation.isPlaying === false, 'Animation.isPlaying should be false when animation play promise is resolved.');
			done();
		},
		function onRejected(e) {
			TKUnit.assert(false, 'Animation play promise should be resolved, not rejected.');
			done(e);
		},
	);
}

export function test_PlayPromiseIsRejectedWhenAnimationIsCancelled(done) {
	done = rejectingOnCancel(done);
	const label = prepareTest();

	const animation = label.createAnimation({ opacity: 0, duration: 5 });

	animation.play().then(
		function onResolved() {
			TKUnit.assert(false, 'Animation play promise should be rejected, not resolved.');
			done();
		},
		function onRejected(e) {
			TKUnit.assert(animation.isPlaying === false, 'Animation.isPlaying should be false when animation play promise is rejected.');
			done();
		},
	);

	animation.cancel();
}

export function test_AnimateOnViewWithoutNativeView_StartsWhenLoaded(done) {
	const label = new Label();
	label.text = 'label';
	let settled = false;

	label
		.animate({ opacity: 0.5, duration: 5 })
		.then(() => {
			settled = true;
			TKUnit.assert(label.isLoaded, 'Animation should only finish once the view is loaded.');
			TKUnit.assertEqual(label.opacity, 0.5, 'label.opacity');
			done();
		})
		.catch(done);

	setTimeout(() => {
		try {
			TKUnit.assertFalse(settled, 'Animation should wait for the view to be loaded.');
			const stackLayout = new StackLayout();
			stackLayout.addChild(label);
			helper.getCurrentPage().content = stackLayout;
		} catch (e) {
			done(e);
		}
	}, 50);
}

export function test_TearDownStopsRunningAnimationAtEndValues() {
	const label = prepareTest();
	const animation = label.createAnimation({ opacity: 0.2, translate: { x: 30, y: 40 }, duration: 5000 });
	animation.play().catch(() => {});

	(<StackLayout>label.parent).removeChild(label);

	TKUnit.assertFalse(animation.isPlaying, 'animation.isPlaying');
	TKUnit.assertEqual(label.opacity, 0.2, 'label.opacity');
	TKUnit.assertEqual(label.translateX, 30, 'label.translateX');
	TKUnit.assertEqual(label.translateY, 40, 'label.translateY');
}

export function test_AnimationLoopStopsWhenViewIsTornDown(done) {
	const label = prepareTest();
	let iterations = 0;
	const loop = (up: boolean) => {
		iterations++;
		label
			.animate({ scale: up ? { x: 1.5, y: 1.5 } : { x: 1, y: 1 }, duration: 20 })
			.then(() => loop(!up))
			.catch(() => {});
	};
	loop(true);

	setTimeout(() => {
		(<StackLayout>label.parent).removeChild(label);
		const iterationsAtTearDown = iterations;
		setTimeout(() => {
			try {
				TKUnit.assert(iterations - iterationsAtTearDown <= 1, `Loop kept running after tear down: ${iterations - iterationsAtTearDown} iterations`);
				done();
			} catch (e) {
				done(e);
			}
		}, 200);
	}, 100);
}

export function test_AnimationCanBePlayedAgainAfterCancel(done) {
	const label = prepareTest();
	const animation = label.createAnimation({ opacity: 0.3, duration: 1000 });

	animation.play().catch(() => {});
	animation.cancel();
	TKUnit.assertFalse(animation.isPlaying, 'animation.isPlaying after cancel');

	animation
		.play()
		.then(() => {
			TKUnit.assertEqual(label.opacity, 0.3, 'label.opacity');
			done();
		})
		.catch(done);
}

export function test_PlaySequentiallyResolvesAfterTheLastStep(done) {
	const label = prepareTest();
	const animation = new Animation(
		[
			{ target: label, opacity: 0.4, duration: 50 },
			{ target: label, translate: { x: 60, y: 0 }, duration: 50 },
			{ target: label, backgroundColor: new Color('red'), duration: 50 },
		],
		true,
	);

	animation
		.play()
		.then(() => {
			TKUnit.assertEqual(label.opacity, 0.4, 'label.opacity');
			TKUnit.assertEqual(label.translateX, 60, 'label.translateX');
			TKUnit.assert((<Color>label.backgroundColor).equals(new Color('red')), 'label.backgroundColor');
			TKUnit.assertFalse(animation.isPlaying, 'animation.isPlaying');
			done();
		})
		.catch(done);
}

export function test_PlaySequentiallyResolvesOnAViewWithBoxShadow(done) {
	const label = prepareTest();
	label.style.boxShadow = '0 2 4 rgba(0, 0, 0, 0.5)';
	const animation = new Animation(
		[
			{ target: label, opacity: 0.4, duration: 50 },
			{ target: label, translate: { x: 60, y: 0 }, duration: 50 },
		],
		true,
	);

	animation
		.play()
		.then(() => {
			TKUnit.assertEqual(label.opacity, 0.4, 'label.opacity');
			TKUnit.assertEqual(label.translateX, 60, 'label.translateX');
			done();
		})
		.catch(done);
}

export function test_TearDownRejectsWhenRejectOnCancelIsSet(done) {
	done = rejectingOnCancel(done);
	const label = prepareTest();
	const animation = label.createAnimation({ opacity: 0.2, duration: 5000 });

	animation
		.play()
		.then(() => done(new Error('Tear down should reject the animation promise.')))
		.catch((e) => {
			try {
				TKUnit.assertEqual(e?.name, 'AbortError', 'rejection name');
				TKUnit.assertEqual(label.opacity, 0.2, 'label.opacity');
				done();
			} catch (err) {
				done(err);
			}
		});

	(<StackLayout>label.parent).removeChild(label);
}

export function test_ReplacedAnimationStopsPlaying(done) {
	// Android runs both animators side by side instead of replacing the first
	if (!__APPLE__) {
		done();

		return;
	}

	const label = prepareTest();
	const first = label.createAnimation({ translate: { x: 100, y: 0 }, duration: 1000 });
	const second = label.createAnimation({ translate: { x: 50, y: 0 }, duration: 20 });

	first.play().catch(() => {});
	second
		.play()
		.then(() => {
			setTimeout(() => {
				try {
					TKUnit.assertFalse(first.isPlaying, 'first.isPlaying after being replaced');
					done();
				} catch (e) {
					done(e);
				}
			}, 50);
		})
		.catch(done);
}

export function test_CancelKeepsOtherAnimationsOnTheView() {
	if (!__APPLE__) {
		return;
	}

	const label = prepareTest();
	const fade = label.createAnimation({ opacity: 0.2, duration: 5000 });
	const move = label.createAnimation({ translate: { x: 100, y: 0 }, duration: 5000 });
	fade.play().catch(() => {});
	move.play().catch(() => {});

	fade.cancel();

	const keys: NSArray<string> = label.ios.layer.animationKeys();
	const remaining = [];
	for (let i = 0; i < (keys?.count ?? 0); i++) {
		remaining.push(keys.objectAtIndex(i));
	}
	move.cancel();

	TKUnit.assert(remaining.indexOf('transform') >= 0, `Translate animation should keep running, found: ${remaining}`);
	TKUnit.assert(remaining.indexOf('opacity') < 0, `Opacity animation should be removed, found: ${remaining}`);
}

export function test_KeyframeAnimationCancelRejectsWhenRejectOnCancelIsSet(done) {
	done = rejectingOnCancel(done);
	const label = prepareTest();
	const info = new KeyframeAnimationInfo();
	info.duration = 100;
	// Keeps playing until cancelled even when the device has animations turned off
	info.iterations = Infinity;
	info.keyframes = [<any>{ duration: 0, declarations: [{ property: 'opacity', value: 1 }] }, <any>{ duration: 1, declarations: [{ property: 'opacity', value: 0 }] }];
	const animation = KeyframeAnimation.keyframeAnimationFromInfo(info);

	animation
		.play(label)
		.then(() => done(new Error('Cancel should reject the keyframe animation promise.')))
		.catch((e) => {
			try {
				TKUnit.assertEqual(e?.name, 'AbortError', 'rejection name');
				done();
			} catch (err) {
				done(err);
			}
		});

	setTimeout(() => animation.cancel(), 50);
}

function assertIOSNativeTransformIsCorrect(view: View) {
	if (__APPLE__) {
		const errorMessage = (<any>require('@nativescript/core/ui/animation'))._getTransformMismatchErrorMessage(view);
		if (errorMessage) {
			TKUnit.assert(false, errorMessage);
		}
	}
}
