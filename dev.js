const { spawn } = require('node:child_process')

const children = []
function stop(code) {
  process.exitCode ??= code
  for (const child of children) {
    if (child.exitCode === null && !child.killed) child.kill()
  }
}

function start(cwd, args) {
  const child = spawn(process.execPath, args, { cwd, stdio: 'inherit' })
  children.push(child)
  child.on('error', () => stop(1))
  child.on('exit', code => stop(code ?? 1))
}

process.on('SIGINT', () => stop(0))
process.on('SIGTERM', () => stop(0))
start('backend', ['--env-file-if-exists=.env', 'src/server.js'])
start('frontend', ['node_modules/vite/bin/vite.js', '--strictPort', ...process.argv.slice(2)])
