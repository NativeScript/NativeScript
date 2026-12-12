// Jest's module registry can't load ES modules from node_modules; Node's own require can.
const { createRequire } = process.getBuiltinModule('node:module');
module.exports = createRequire(__filename)('oxc-parser');
