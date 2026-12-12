const fs = require('node:fs');
const path = require('node:path');

const source = __dirname;
const destination = process.argv[2] || path.resolve(source, '..', 'support-hub-server', 'public');
const output = path.join(destination, 'index.html');
const styles = [
  'style.css', 'app-theme.css', 'radio.css', 'radio-qr.css', 'youtube-shared.css', 'radio-youtube.css',
  'terra.css', 'login.css', 'personal-desk.css', 'work-navigation.css', 'leads-hub.css', 'team-calls.css',
  'donor.css', 'weekend-report.css', 'admin-desk.css', 'graphite-theme.css'
];
const scripts = [
  'media-volume.js', 'navigation-icons.js', 'radio-qr.js',
  'youtube-shared.js', 'radio-youtube.js', 'radio.js', 'dating-sites.js', 'lead-hub.js',
  'team-calls.js', 'donor.js', 'weekend-report.js', 'login.js', 'app-ui.js', 'terra.js',
  'lead-requests.js', 'personal-desk.js', 'work-navigation.js', 'admin-desk.js', 'graphite-theme.js', 'web-app.js'
];
fs.mkdirSync(destination, { recursive: true });
for (const file of [...styles, ...scripts]) {
  const from = path.join(source, file), to = path.join(destination, file);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}
fs.mkdirSync(path.join(destination, 'assets', 'login'), { recursive: true });
fs.copyFileSync(path.join(source, 'assets', 'login', 'premium-office.png'), path.join(destination, 'assets', 'login', 'premium-office.png'));
fs.mkdirSync(path.join(destination, 'vendor'), { recursive: true });
fs.copyFileSync(path.join(source, 'node_modules', 'socket.io-client', 'dist', 'socket.io.min.js'), path.join(destination, 'vendor', 'socket.io.min.js'));
fs.copyFileSync(path.join(source, 'moan.mp3'), path.join(destination, 'moan.mp3'));
let html = fs.readFileSync(path.join(source, 'index.html'), 'utf8');
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
html = html.replace(/<template\b[^>]*>[\s\S]*?<\/template\s*>/gi, '');
html = html.replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, tag => {
  const href = tag.match(/href=["']([^"']+)["']/i)?.[1];
  return href && styles.includes(path.basename(href)) ? `<link rel="stylesheet" href="${path.basename(href)}">` : '';
});
html = html.replace('<title>Leads Hub</title>', '<title>Leads Hub · рабочее пространство</title>');
html = html.replace('</body>', `${['vendor/socket.io.min.js', ...scripts].map(file => `<script src="${file}"></script>`).join('\n  ')}\n</body>`);
fs.writeFileSync(output, html);
console.log(`Generated browser Leads Hub at ${output}`);
