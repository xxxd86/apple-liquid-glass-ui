#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Installing Apple Liquid Glass UI Skill for Codex...');

// Get user's home directory
const homeDir = process.env.HOME || process.env.USERPROFILE;
if (!homeDir) {
  console.error('❌ Could not determine home directory');
  process.exit(1);
}

// Determine Codex skills directory based on platform
let codexSkillsDir;
if (process.platform === 'win32') {
  codexSkillsDir = path.join(homeDir, '.codex', 'skills');
} else {
  codexSkillsDir = path.join(homeDir, '.codex', 'skills');
}

// Create skills directory if it doesn't exist
if (!fs.existsSync(codexSkillsDir)) {
  console.log(`📁 Creating Codex skills directory: ${codexSkillsDir}`);
  fs.mkdirSync(codexSkillsDir, { recursive: true });
}

const skillName = 'apple-liquid-glass-ui';
const targetDir = path.join(codexSkillsDir, skillName);

// Check if skill already exists
if (fs.existsSync(targetDir)) {
  console.log(`⚠️  Skill "${skillName}" already exists. Overwriting...`);
  // Remove existing directory
  fs.rmSync(targetDir, { recursive: true, force: true });
}

// Create target directory
fs.mkdirSync(targetDir, { recursive: true });

// Copy files
const filesToCopy = [
  'SKILL.md',
  'README.md',
  'package.json'
];

const dirsToCopy = [
  'agents',
  'references'
];

console.log(`📋 Copying files to: ${targetDir}`);

// Copy individual files
filesToCopy.forEach(file => {
  const source = path.join(__dirname, '..', file);
  const target = path.join(targetDir, file);

  if (fs.existsSync(source)) {
    fs.copyFileSync(source, target);
    console.log(`  ✓ ${file}`);
  }
});

// Copy directories
dirsToCopy.forEach(dir => {
  const source = path.join(__dirname, '..', dir);
  const target = path.join(targetDir, dir);

  if (fs.existsSync(source)) {
    copyDirSync(source, target);
    console.log(`  ✓ ${dir}/`);
  }
});

console.log('\n✅ Installation complete!');
console.log(`📁 Skill installed at: ${targetDir}`);
console.log('\n🎉 The Apple Liquid Glass UI skill is now available in your Codex environment.');
console.log('💡 Usage: Mention "$apple-liquid-glass-ui" or "Apple liquid glass UI" in your prompts.');
console.log('\nExample prompts:');
console.log('  • "Generate a navigation bar with Apple liquid glass effect using $apple-liquid-glass-ui"');
console.log('  • "Create a dashboard with Apple VisionOS-style glass components"');
console.log('  • "Design a settings panel with liquid glass UI"');

// Helper function to copy directories recursively
function copyDirSync(source, target) {
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }

  const entries = fs.readdirSync(source, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(source, entry.name);
    const destPath = path.join(target, entry.name);

    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}