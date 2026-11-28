import { readFileSync } from 'node:fs';

const themeSource = readFileSync(
  new URL('../src/styles/themes/_themes.scss', import.meta.url),
  'utf8',
);
const themePattern = /html\[data-theme="([^"]+)"\]\s*\{([^}]+)\}/g;
const tokenPattern = /--color-([\w-]+):\s*(#[\da-f]{6})/gi;
const expectedThemes = new Set([
  'midnight-cobalt',
  'modern-earth',
  'creative-digital',
  'neo-brutalist',
]);

const textPairs = [
  ['text', 'background', 'normal'],
  ['text', 'surface', 'normal'],
  ['text', 'surface-raised', 'normal'],
  ['text-muted', 'background', 'normal'],
  ['text-muted', 'surface', 'normal'],
  ['accent-text', 'background', 'normal'],
  ['accent-text', 'surface', 'normal'],
  ['accent-text', 'surface-raised', 'normal'],
  ['accent-text', 'surface', 'large', 0.75],
  ['accent-text', 'surface-raised', 'large', 0.75],
  ['background', 'accent', 'normal'],
  ['accent', 'background', 'large'],
  ['background', 'secondary-accent', 'large'],
];

const borderPairs = [
  ['border', 'background'],
  ['border', 'surface'],
  ['border', 'surface-raised'],
  ['accent', 'background'],
  ['accent-text', 'surface-raised'],
];

function luminance(hex) {
  const channels = hex.match(/[\da-f]{2}/gi).map((channel) => {
    const value = Number.parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrastRatio(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

let failures = 0;
let themeCount = 0;
const seenThemes = new Set();

for (const [, themeName, declarations] of themeSource.matchAll(themePattern)) {
  themeCount += 1;
  seenThemes.add(themeName);
  const tokens = Object.fromEntries(
    [...declarations.matchAll(tokenPattern)].map(([, name, value]) => [name, value]),
  );

  for (const [foregroundName, backgroundName, textSize, opacity = 1] of textPairs) {
    let foreground = tokens[foregroundName];
    const background = tokens[backgroundName];
    const minimum = textSize === 'large' ? 3 : 4.5;

    if (!foreground || !background) {
      console.error(`${themeName}: missing --color-${!foreground ? foregroundName : backgroundName}`);
      failures += 1;
      continue;
    }

    if (opacity < 1) {
      const foregroundChannels = foreground.match(/[\da-f]{2}/gi).map((channel) =>
        Number.parseInt(channel, 16),
      );
      const backgroundChannels = background.match(/[\da-f]{2}/gi).map((channel) =>
        Number.parseInt(channel, 16),
      );
      foreground = `#${foregroundChannels
        .map((channel, index) =>
          Math.round(channel * opacity + backgroundChannels[index] * (1 - opacity))
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')}`;
    }

    const ratio = contrastRatio(foreground, background);
    const result = ratio >= minimum ? 'PASS' : 'FAIL';
    console.log(
      `${result} ${themeName} text ${foregroundName}/${backgroundName}: ${ratio.toFixed(2)}:1 (min ${minimum}:1)`,
    );
    if (ratio < minimum) failures += 1;
  }

  for (const [borderName, backgroundName] of borderPairs) {
    const border = tokens[borderName];
    const background = tokens[backgroundName];

    if (!border || !background) {
      console.error(`${themeName}: missing --color-${!border ? borderName : backgroundName}`);
      failures += 1;
      continue;
    }

    const ratio = contrastRatio(border, background);
    const result = ratio >= 3 ? 'PASS' : 'FAIL';
    console.log(
      `${result} ${themeName} UI border ${borderName}/${backgroundName}: ${ratio.toFixed(2)}:1 (min 3:1)`,
    );
    if (ratio < 3) failures += 1;
  }
}

if (themeCount === 0) {
  console.error('No theme token blocks found.');
  process.exitCode = 1;
} else if (
  themeCount !== expectedThemes.size ||
  seenThemes.size !== expectedThemes.size ||
  [...expectedThemes].some((name) => !seenThemes.has(name))
) {
  const missingThemes = [...expectedThemes].filter((name) => !seenThemes.has(name));
  console.error(`Expected ${expectedThemes.size} theme blocks; found ${themeCount}. Missing: ${missingThemes.join(', ') || 'none'}.`);
  process.exitCode = 1;
} else if (failures > 0) {
  console.error(`Contrast check failed: ${failures} pair(s) below threshold or missing tokens.`);
  process.exitCode = 1;
} else {
  console.log(`Contrast check passed: ${themeCount} themes, ${textPairs.length + borderPairs.length} pairs per theme.`);
}
