// Stops a deploy of files that are not in any commit.
import { execFileSync } from 'node:child_process';

const changes = execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim();
if (changes) {
  console.error(`Commit or stash these changes before deploying:\n${changes}`);
  process.exit(1);
}
