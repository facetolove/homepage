import { execFileSync } from 'node:child_process';

const source = '/home/ubuntu/upload/照片9（團隊成員鴻揚).HEIC';
const output = '/home/ubuntu/webdev-static-assets/face-to-love/team-joseph-source.png';

execFileSync('magick', [source, '-auto-orient', output], { stdio: 'inherit' });
console.log(output);
