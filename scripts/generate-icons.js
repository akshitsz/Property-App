/**
 * Property Theka — App Icon Generator
 *
 * Reads assets/logo.svg and writes all required icon PNGs for Android and iOS.
 *
 * Run:
 *   node scripts/generate-icons.js
 *
 * Requires:  npm install sharp --save-dev
 */

const sharp = require('sharp');
const path  = require('path');
const fs    = require('fs');

const ROOT   = path.resolve(__dirname, '..');
const SVG    = path.join(ROOT, 'assets', 'logo.svg');

// ── Android ──────────────────────────────────────────────────────────────────
// Legacy raster icons (work on all Android versions)
const ANDROID_BASE = path.join(ROOT, 'android', 'app', 'src', 'main', 'res');
const ANDROID_ICONS = [
  { dir: 'mipmap-mdpi',    size: 48  },
  { dir: 'mipmap-hdpi',    size: 72  },
  { dir: 'mipmap-xhdpi',   size: 96  },
  { dir: 'mipmap-xxhdpi',  size: 144 },
  { dir: 'mipmap-xxxhdpi', size: 192 },
];

// ── iOS ───────────────────────────────────────────────────────────────────────
const IOS_BASE = path.join(
  ROOT, 'ios', 'propertyTheka', 'Images.xcassets', 'AppIcon.appiconset'
);
// Logical size × scale = actual pixel size
const IOS_ICONS = [
  { name: 'Icon-20@2x.png',  size: 40   },   // 20×20 @2x
  { name: 'Icon-20@3x.png',  size: 60   },   // 20×20 @3x
  { name: 'Icon-29@2x.png',  size: 58   },   // 29×29 @2x
  { name: 'Icon-29@3x.png',  size: 87   },   // 29×29 @3x
  { name: 'Icon-40@2x.png',  size: 80   },   // 40×40 @2x
  { name: 'Icon-40@3x.png',  size: 120  },   // 40×40 @3x
  { name: 'Icon-60@2x.png',  size: 120  },   // 60×60 @2x  (same pixels as above)
  { name: 'Icon-60@3x.png',  size: 180  },   // 60×60 @3x
  { name: 'Icon-1024.png',   size: 1024 },   // App Store / iOS marketing
];

async function resizeTo(size) {
  return sharp(SVG).resize(size, size).png({ compressionLevel: 9 });
}

async function generateAndroid() {
  console.log('\n📱  Android icons');
  for (const { dir, size } of ANDROID_ICONS) {
    const dirPath = path.join(ANDROID_BASE, dir);
    fs.mkdirSync(dirPath, { recursive: true });

    // Square icon
    await (await resizeTo(size))
      .toFile(path.join(dirPath, 'ic_launcher.png'));

    // Round icon (same content — Android clips to circle automatically)
    await (await resizeTo(size))
      .toFile(path.join(dirPath, 'ic_launcher_round.png'));

    console.log(`  ✓  ${dir}/ic_launcher.png  (${size}×${size})`);
  }
}

async function generateIOS() {
  console.log('\n🍎  iOS icons');
  fs.mkdirSync(IOS_BASE, { recursive: true });

  for (const { name, size } of IOS_ICONS) {
    await (await resizeTo(size))
      .toFile(path.join(IOS_BASE, name));
    console.log(`  ✓  ${name}  (${size}×${size})`);
  }

  // Update Contents.json with filenames
  const contents = {
    images: [
      { idiom: 'iphone', scale: '2x', size: '20x20',     filename: 'Icon-20@2x.png'  },
      { idiom: 'iphone', scale: '3x', size: '20x20',     filename: 'Icon-20@3x.png'  },
      { idiom: 'iphone', scale: '2x', size: '29x29',     filename: 'Icon-29@2x.png'  },
      { idiom: 'iphone', scale: '3x', size: '29x29',     filename: 'Icon-29@3x.png'  },
      { idiom: 'iphone', scale: '2x', size: '40x40',     filename: 'Icon-40@2x.png'  },
      { idiom: 'iphone', scale: '3x', size: '40x40',     filename: 'Icon-40@3x.png'  },
      { idiom: 'iphone', scale: '2x', size: '60x60',     filename: 'Icon-60@2x.png'  },
      { idiom: 'iphone', scale: '3x', size: '60x60',     filename: 'Icon-60@3x.png'  },
      { idiom: 'ios-marketing', scale: '1x', size: '1024x1024', filename: 'Icon-1024.png' },
    ],
    info: { author: 'xcode', version: 1 },
  };

  fs.writeFileSync(
    path.join(IOS_BASE, 'Contents.json'),
    JSON.stringify(contents, null, 2)
  );
  console.log('  ✓  Contents.json updated');
}

async function main() {
  console.log('Property Theka — generating app icons from assets/logo.svg');

  if (!fs.existsSync(SVG)) {
    console.error('✗  assets/logo.svg not found — run from the project root');
    process.exit(1);
  }

  await generateAndroid();
  await generateIOS();

  console.log('\n✅  Done. Rebuild the app to see the new icon.\n');
  console.log('   Android:  npx react-native run-android');
  console.log('   iOS:      cd ios && pod install && cd .. && npx react-native run-ios\n');
}

main().catch(err => { console.error('✗', err.message); process.exit(1); });
