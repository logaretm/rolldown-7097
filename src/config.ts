// Import Node.js built-ins (these should trigger __toESM)
import * as fs from 'fs';
import * as path from 'path';

export function readConfig() {
  const configPath = path.join(process.cwd(), 'config.json');
  if (fs.existsSync(configPath)) {
    return fs.readFileSync(configPath, 'utf-8');
  }
  return null;
}

export const CONFIG_DIR = '/etc/config';

