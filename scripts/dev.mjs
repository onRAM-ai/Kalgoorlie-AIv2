import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
const valueAfter = (flag, fallback) => {
  const index = args.indexOf(flag);
  return index === -1 ? fallback : args[index + 1] ?? fallback;
};

const host = valueAfter('--host', valueAfter('-H', '0.0.0.0'));
const port = valueAfter('--port', valueAfter('-p', '3000'));
const child = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'dev', '-H', host, '-p', port],
  { stdio: 'inherit' },
);

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}

child.on('exit', (code) => process.exit(code ?? 0));
