const { execSync } = require('child_process');
const os = require('os');

console.log('Running postinstall script...');

try {
  if (os.platform() === 'win32') {
    console.log('Detected Windows, running scripts/postinstall.bat');
    execSync('scripts\\postinstall.bat', { stdio: 'inherit' });
  } else {
    console.log('Detected non-Windows, running scripts/postinstall.sh');
    execSync('sh scripts/postinstall.sh', { stdio: 'inherit' });
  }
} catch (error) {
  console.error('Postinstall script failed:', error.message);
  process.exit(1);
}
