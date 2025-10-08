const fs = require('fs');
const path = require('path');

console.log('Checking Next.js installation...');

// Check if node_modules directory exists
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('node_modules directory does not exist');
  process.exit(1);
}

// Check if next directory exists
const nextPath = path.join(nodeModulesPath, 'next');
if (!fs.existsSync(nextPath)) {
  console.log('Next.js is not installed');
  console.log('Please run: npm install next@15.0.0 react@19.0.0 react-dom@19.0.0 recharts@2.12.7 --legacy-peer-deps');
  process.exit(1);
}

console.log('Next.js is installed');

// Check if dist/bin/next exists
const nextBinPath = path.join(nextPath, 'dist', 'bin', 'next');
if (!fs.existsSync(nextBinPath)) {
  console.log('Next.js CLI is not properly installed');
  console.log('Please run: npm install next@15.0.0 react@19.0.0 react-dom@19.0.0 recharts@2.12.7 --legacy-peer-deps');
  process.exit(1);
}

console.log('Next.js CLI is properly installed');

// Check other dependencies
const dependencies = ['react', 'react-dom', 'recharts'];
for (const dep of dependencies) {
  const depPath = path.join(nodeModulesPath, dep);
  if (!fs.existsSync(depPath)) {
    console.log(`${dep} is not installed`);
    console.log(`Please run: npm install ${dep}`);
    process.exit(1);
  }
  console.log(`${dep} is installed`);
}

console.log('All dependencies are installed. You can now run the development server.');