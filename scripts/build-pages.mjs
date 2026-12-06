import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const root = process.cwd()
const run = (command, args, cwd = root) => execFileSync(command, args, { cwd, stdio: 'inherit' })
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
const output = resolve('dist')
const record = (directory, ref, commit) => writeFileSync(join(directory, 'review.json'), `${JSON.stringify({ ref, commit }, null, 2)}\n`)

// The workflow checks out main here, regardless of which preview branch triggered it.
if (git('rev-parse', 'HEAD') !== git('rev-parse', 'origin/main')) throw new Error('Pages root must be built from origin/main')
run('npm', ['run', 'check'])
record(output, 'main', git('rev-parse', 'HEAD'))

// Opt-in review branches share the one Pages site without replacing its main index.
const branches = git('for-each-ref', '--format=%(refname:short)', 'refs/remotes/origin/preview/').split('\n').filter(Boolean)
for (const branch of branches) {
  const slug = branch.slice('origin/preview/'.length)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Use preview/<lowercase-hyphenated-name>: ${branch}`)
  const temporary = mkdtempSync(join(tmpdir(), 'sudoku-preview-'))
  const checkout = join(temporary, 'checkout')
  try {
    run('git', ['worktree', 'add', '--detach', checkout, branch])
    run('npm', ['ci'], checkout)
    run('npm', ['run', 'typecheck'], checkout)
    run('npm', ['run', 'lint'], checkout)
    run('npm', ['test'], checkout)
    run('npm', ['run', 'build', '--', '--base', `/sudoku_explorables/previews/${slug}/`], checkout)
    const destination = join(output, 'previews', slug)
    mkdirSync(destination, { recursive: true })
    cpSync(join(checkout, 'dist'), destination, { recursive: true })
    record(destination, branch.slice('origin/'.length), git('rev-parse', branch))
  } finally {
    run('git', ['worktree', 'remove', '--force', checkout])
    rmSync(temporary, { recursive: true, force: true })
  }
}
