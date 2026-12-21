// index.html과 favicon.svg를 Capacitor용 www 폴더로 복사합니다.
import { mkdirSync, copyFileSync, rmSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'favicon.svg']) copyFileSync(f, `www/${f}`);
console.log('www 준비 완료');
