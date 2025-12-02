const fs = require('fs');
const path = require('path');

// Read all SVG files from public/icons/outline and public/icons/solid
const outlineDir = path.join(__dirname, '../public/icons/outline');
const solidDir = path.join(__dirname, '../public/icons/solid');

// Get categories from folder structure
function getCategoriesFromFolders(baseDir) {
  if (!fs.existsSync(baseDir)) {
    console.log(`Directory ${baseDir} does not exist`);
    return {};
  }

  const icons = {};
  const entries = fs.readdirSync(baseDir, { withFileTypes: true });

  entries.forEach(entry => {
    if (entry.isDirectory()) {
      // This is a category folder
      const categoryId = entry.name;
      const categoryPath = path.join(baseDir, categoryId);

      // Get all SVG files in this category
      const files = fs.readdirSync(categoryPath);
      files.forEach(file => {
        if (file.endsWith('.svg')) {
          const iconName = file.replace('.svg', '');
          const svgPath = path.join(categoryPath, file);
          const svgContent = fs.readFileSync(svgPath, 'utf-8');

          // Store icon data
          if (!icons[iconName]) {
            icons[iconName] = {};
          }
          icons[iconName].name = iconName;
          icons[iconName].category = categoryId;

          return { iconName, svgContent };
        }
      });
    }
  });

  return icons;
}

// Process both outline and solid directories
const allIcons = {};

// Helper function to scale SVG path data numbers by a factor
function scalePathData(pathData, scale) {
  // SVG path number regex - handles all forms:
  // - integers: 10, -5
  // - decimals: 1.5, -0.3, .5, -.5
  // - scientific: 1e-5, 1.5e+10
  // This regex captures numbers while preserving command letters
  const result = [];
  let i = 0;
  let lastWasNumber = false;

  while (i < pathData.length) {
    const char = pathData[i];

    // Skip whitespace and commas
    if (char === ' ' || char === ',' || char === '\t' || char === '\n' || char === '\r') {
      result.push(char);
      lastWasNumber = false;
      i++;
      continue;
    }

    // SVG path commands
    if (/[MmZzLlHhVvCcSsQqTtAa]/.test(char)) {
      result.push(char);
      lastWasNumber = false;
      i++;
      continue;
    }

    // Try to parse a number starting at position i
    let numStr = '';

    // Optional leading minus
    if (pathData[i] === '-') {
      numStr += '-';
      i++;
    }

    // Integer part (may be empty for .5 style)
    while (i < pathData.length && /[0-9]/.test(pathData[i])) {
      numStr += pathData[i];
      i++;
    }

    // Decimal part
    if (i < pathData.length && pathData[i] === '.') {
      numStr += '.';
      i++;
      while (i < pathData.length && /[0-9]/.test(pathData[i])) {
        numStr += pathData[i];
        i++;
      }
    }

    // Scientific notation
    if (i < pathData.length && (pathData[i] === 'e' || pathData[i] === 'E')) {
      numStr += pathData[i];
      i++;
      if (i < pathData.length && (pathData[i] === '+' || pathData[i] === '-')) {
        numStr += pathData[i];
        i++;
      }
      while (i < pathData.length && /[0-9]/.test(pathData[i])) {
        numStr += pathData[i];
        i++;
      }
    }

    if (numStr && numStr !== '-' && numStr !== '.') {
      const num = parseFloat(numStr);
      if (!isNaN(num)) {
        const scaledNum = (num * scale).toString();
        // Add space separator if last output was also a number
        // and the new number doesn't start with minus (which is a natural separator)
        if (lastWasNumber && !scaledNum.startsWith('-')) {
          result.push(' ');
        }
        result.push(scaledNum);
        lastWasNumber = true;
      } else {
        result.push(numStr);
        lastWasNumber = false;
      }
    } else if (numStr) {
      // Push back whatever we collected if it's not a valid number
      result.push(numStr);
      lastWasNumber = false;
    } else {
      // Unknown character, just push it
      result.push(char);
      lastWasNumber = false;
      i++;
    }
  }

  return result.join('');
}

// Helper function to scale SVG paths from 24x24 to 48x48 viewBox
function scalePathsTo48(svgContent) {
  // Check if viewBox is 24x24
  const viewBoxMatch = svgContent.match(/viewBox="([^"]*)"/);
  if (!viewBoxMatch) return svgContent;

  const viewBox = viewBoxMatch[1].split(' ').map(Number);
  const width = viewBox[2] - viewBox[0];
  const height = viewBox[3] - viewBox[1];

  // Only scale if it's 24x24
  if (width !== 24 || height !== 24) return svgContent;

  // Scale all numeric values in path d attributes by 2
  svgContent = svgContent.replace(/\sd="([^"]*)"/g, (_, pathData) => {
    const scaledPath = scalePathData(pathData, 2);
    return ` d="${scaledPath}"`;
  });

  // Scale x, y, width, height, cx, cy, r, rx, ry attributes by 2 (but not in viewBox)
  const attrsToScale = ['cx', 'cy', 'rx', 'ry', 'x1', 'y1', 'x2', 'y2'];
  attrsToScale.forEach(attr => {
    const regex = new RegExp(`\\s${attr}="([^"]*)"`, 'g');
    svgContent = svgContent.replace(regex, (match, value) => {
      const num = parseFloat(value);
      if (!isNaN(num)) {
        return ` ${attr}="${num * 2}"`;
      }
      return match;
    });
  });

  // Scale width/height/x/y attributes on elements (not on svg root which may have explicit sizing)
  // Only scale these when they appear on non-svg elements
  ['x', 'y', 'width', 'height'].forEach(attr => {
    const regex = new RegExp(`(<(?!svg)[^>]*\\s)${attr}="([^"]*)"`, 'g');
    svgContent = svgContent.replace(regex, (match, prefix, value) => {
      const num = parseFloat(value);
      if (!isNaN(num)) {
        return `${prefix}${attr}="${num * 2}"`;
      }
      return match;
    });
  });

  // Scale r attribute (circle radius)
  svgContent = svgContent.replace(/\sr="([^"]*)"/g, (match, value) => {
    const num = parseFloat(value);
    if (!isNaN(num)) {
      return ` r="${num * 2}"`;
    }
    return match;
  });

  // Scale stroke-width by 2
  svgContent = svgContent.replace(/stroke-width="([^"]*)"/g, (match, value) => {
    const num = parseFloat(value);
    if (!isNaN(num)) {
      return `stroke-width="${num * 2}"`;
    }
    return match;
  });

  // Scale polygon and polyline points attribute
  svgContent = svgContent.replace(/\spoints="([^"]*)"/g, (_, pointsData) => {
    const scaledPoints = scalePathData(pointsData, 2);
    return ` points="${scaledPoints}"`;
  });

  // Update viewBox to 48x48 LAST (after all other scaling)
  svgContent = svgContent.replace(/viewBox="0 0 24 24"/, 'viewBox="0 0 48 48"');

  // Update width/height on the svg element
  svgContent = svgContent.replace(/<svg([^>]*)\swidth="24"/, '<svg$1 width="48"');
  svgContent = svgContent.replace(/<svg([^>]*)\sheight="24"/, '<svg$1 height="48"');

  return svgContent;
}

// Process outline icons
console.log('Processing outline icons...');
const outlineEntries = fs.readdirSync(outlineDir, { withFileTypes: true });
outlineEntries.forEach(entry => {
  if (entry.isDirectory()) {
    const categoryId = entry.name;
    const categoryPath = path.join(outlineDir, categoryId);
    const files = fs.readdirSync(categoryPath);

    files.forEach(file => {
      if (file.endsWith('.svg')) {
        const iconName = file.replace('.svg', '');
        const svgPath = path.join(categoryPath, file);
        const svgContent = fs.readFileSync(svgPath, 'utf-8');

        if (!allIcons[iconName]) {
          allIcons[iconName] = {
            name: iconName,
            category: categoryId
          };
        }
        allIcons[iconName].outline = svgContent;
      }
    });
  }
});

// Process solid icons
console.log('Processing solid icons...');
const solidEntries = fs.readdirSync(solidDir, { withFileTypes: true });
solidEntries.forEach(entry => {
  if (entry.isDirectory()) {
    const categoryId = entry.name;
    const categoryPath = path.join(solidDir, categoryId);
    const files = fs.readdirSync(categoryPath);

    files.forEach(file => {
      if (file.endsWith('.svg')) {
        const iconName = file.replace('.svg', '');
        const svgPath = path.join(categoryPath, file);
        let svgContent = fs.readFileSync(svgPath, 'utf-8');
        // Scale 24x24 solid icons to 48x48 to match outline icons
        svgContent = scalePathsTo48(svgContent);

        if (!allIcons[iconName]) {
          allIcons[iconName] = {
            name: iconName,
            category: categoryId
          };
        }
        allIcons[iconName].solid = svgContent;
      }
    });
  }
});

// Filter icons that have both outline and solid versions
const completeIcons = Object.values(allIcons).filter(icon => icon.outline && icon.solid);

console.log(`Found ${completeIcons.length} complete icons (with both outline and solid)`);

// Write to JSON file
const outputPath = path.join(__dirname, '../lib/icons.json');
fs.writeFileSync(outputPath, JSON.stringify(completeIcons, null, 2));

console.log(`\nGenerated ${outputPath}`);
console.log(`Total icons: ${completeIcons.length}`);
