#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Colors for console output
const cyan = '\x1b[36m';
const green = '\x1b[32m';
const reset = '\x1b[0m';

const sourceDir = path.join(__dirname, 'skills');
const targetBase = path.join(process.cwd(), '.agent');
const targetDir = path.join(targetBase, 'skills');

console.log(`${cyan}🚀 Installing Antigravity Skills...${reset}`);

// 1. Ensure source exists
if (!fs.existsSync(sourceDir)) {
    console.error(`Error: Source skills directory not found at ${sourceDir}`);
    process.exit(1);
}

// 2. Ensure .agent directory exists
if (!fs.existsSync(targetBase)) {
    fs.mkdirSync(targetBase);
}

// 3. Copy skills recursively
try {
    fs.cpSync(sourceDir, targetDir, { recursive: true, force: true });
    console.log(`${green}✅ Skills successfully installed to:${reset} ${targetDir}`);
} catch (err) {
    console.error(`Error copying files: ${err.message}`);
    process.exit(1);
}
