import { spawnSync } from 'node:child_process';
import { copyFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const next = join(project, 'node_modules', 'next', 'dist', 'bin', 'next');
const build = spawnSync(process.execPath, [next, 'build', '--webpack'], {
  cwd: project,
  env: { ...process.env, ACADEMY_STATIC_EXPORT: 'true', ACADEMY_ENABLE_INDEXING: 'false' },
  stdio: 'inherit',
});

if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

const output = join(project, 'out');
// Netlify serves a sibling .html file at the slashless URL used by the corporate proxy.
renameSync(join(output, 'academy', 'index.html'), join(output, 'academy.html'));
copyFileSync(join(output, 'academy', '404.html'), join(output, '404.html'));
writeFileSync(join(output, '_redirects'), '/ /academy 302\n');
writeFileSync(join(output, '_headers'), '/academy/opengraph-image\n  Content-Type: image/png\n');
