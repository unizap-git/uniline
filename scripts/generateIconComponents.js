const fs = require('fs');
const path = require('path');

// Load icons from icons.json (the single source of truth)
const iconsJsonPath = path.join(__dirname, '../lib/icons.json');
const iconsData = JSON.parse(fs.readFileSync(iconsJsonPath, 'utf8'));

const componentsDir = path.join(__dirname, '../icons');

// Create icons directory if it doesn't exist
if (!fs.existsSync(componentsDir)) {
  fs.mkdirSync(componentsDir, { recursive: true });
}

// Helper function to convert icon name to PascalCase component name
function toPascalCase(str) {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

// Helper function to process SVG content from icons.json
function processSvgContent(svgString, isSolid = false) {
  if (!svgString) return { innerContent: '', viewBox: '0 0 48 48', isStrokeBased: false };

  // Remove XML declaration and comments
  let cleanedSvg = svgString
    .replace(/<\?xml.*?\?>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim();

  // Extract viewBox attribute if it exists
  const viewBoxMatch = cleanedSvg.match(/viewBox="([^"]*)"/);
  let viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 48 48';

  // Extract content between <svg> tags
  const svgMatch = cleanedSvg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/);
  if (!svgMatch) {
    return { innerContent: '', viewBox, isStrokeBased: false };
  }

  let innerContent = svgMatch[1].trim();

  if (isSolid) {
    // For solid/filled icons: check if it's actually a fill-based or stroke-based icon
    // Count fills (excluding 'none') vs strokes
    const fillCount = (innerContent.match(/fill="(?!none)[^"]*"/g) || []).length;
    const strokeCount = (innerContent.match(/stroke="[^"]*"/g) || []).length;

    // If more strokes than fills, this is a stroke-based "solid" icon
    // Keep strokes but replace colors with placeholder
    const isStrokeBased = strokeCount > fillCount;

    if (isStrokeBased) {
      // This solid icon is actually stroke-based, keep strokes but mark for color replacement
      innerContent = innerContent
        .replace(/stroke="[^"]*"/g, 'stroke="__STROKE_COLOR__"')
        .replace(/fill="(?!none)([^"]*)"/g, 'fill="__FILL_COLOR__"');
    } else {
      // This is a proper fill-based icon
      innerContent = innerContent
        .replace(/\s+stroke="[^"]*"/g, '')
        .replace(/\s+stroke-width="[^"]*"/g, '')
        .replace(/\s+stroke-linecap="[^"]*"/g, '')
        .replace(/\s+stroke-linejoin="[^"]*"/g, '');

      // Replace non-none fills with __FILL_COLOR__ placeholder
      const hasFills = /fill="(?!none)[^"]*"/.test(innerContent);
      if (hasFills) {
        innerContent = innerContent.replace(/fill="(?!none)([^"]*)"/g, 'fill="__FILL_COLOR__"');
      } else {
        // No fills found - add fill attribute to all shape elements
        innerContent = innerContent
          .replace(/<(path|rect|circle|polygon|ellipse|line|polyline)([^>]*?)(\/?>)/g, (_, tag, attrs, close) => {
            if (attrs.includes('fill="none"')) {
              return '<' + tag + attrs.replace('fill="none"', 'fill="__FILL_COLOR__"') + close;
            }
            return '<' + tag + attrs + ' fill="__FILL_COLOR__"' + close;
          });
      }
    }

    return { innerContent, viewBox, isStrokeBased };
  } else {
    // For outline icons: remove all fill and stroke attributes
    // so they can be controlled by props
    innerContent = innerContent
      .replace(/\s+stroke="[^"]*"/g, '')
      .replace(/\s+stroke-width="[^"]*"/g, '')
      .replace(/\s+stroke-linecap="[^"]*"/g, '')
      .replace(/\s+stroke-linejoin="[^"]*"/g, '')
      .replace(/\s+fill="[^"]*"/g, '');
  }

  return { innerContent, viewBox, isStrokeBased: false };
}

// Generate component template with embedded SVG
function generateComponent(componentName, outlineSvg, solidSvg, outlineViewBox, solidViewBox, isStrokeBased) {
  // Escape backticks, quotes, ${}, and newlines in SVG content
  const escapeSvg = (svg) => svg.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/`/g, '\\`').replace(/\$/g, '\\$').replace(/\n/g, ' ').replace(/\r/g, '');

  const outlineSvgEscaped = escapeSvg(outlineSvg);
  const solidSvgEscaped = solidSvg ? escapeSvg(solidSvg) : outlineSvgEscaped;

  // Use a different variable name if component is named 'React' to avoid conflicts
  const reactVarName = componentName === 'React' ? 'ReactLib' : 'React';

  // Check if viewBox differs between outline and solid
  const hasDifferentViewBox = outlineViewBox !== solidViewBox;

  // Generate different code based on whether the solid icon is stroke-based
  if (isStrokeBased) {
    // Stroke-based solid icon: replace both stroke and fill colors
    return `'use strict';

var ${reactVarName} = require('react');

function ${componentName}(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  ${hasDifferentViewBox ? `var viewBox;` : ''}
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '${solidSvgEscaped}'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    ${hasDifferentViewBox ? `viewBox = '${solidViewBox}';` : ''}
  } else {
    svgContent = '${outlineSvgEscaped}';
    ${hasDifferentViewBox ? `viewBox = '${outlineViewBox}';` : ''}
  }

  return ${reactVarName}.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: ${hasDifferentViewBox ? 'viewBox' : `'${outlineViewBox}'`},
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = ${componentName};
`;
  } else {
    // Fill-based solid icon: original behavior
    return `'use strict';

var ${reactVarName} = require('react');

function ${componentName}(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  ${hasDifferentViewBox ? `var viewBox;` : ''}
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '${solidSvgEscaped}'.replace(/__FILL_COLOR__/g, color);
    ${hasDifferentViewBox ? `viewBox = '${solidViewBox}';` : ''}
  } else {
    svgContent = '${outlineSvgEscaped}';
    ${hasDifferentViewBox ? `viewBox = '${outlineViewBox}';` : ''}
  }

  return ${reactVarName}.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: ${hasDifferentViewBox ? 'viewBox' : `'${outlineViewBox}'`},
    fill: fill ? undefined : 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: fill ? undefined : 'round',
    strokeLinejoin: fill ? undefined : 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = ${componentName};
`;
  }
}

console.log(`Loading icons from ${iconsJsonPath}...`);
console.log(`Found ${iconsData.length} icons in icons.json`);

// Deduplicate icons by component name (keep first occurrence)
const uniqueIcons = new Map();
const duplicates = [];

iconsData.forEach(icon => {
  const componentName = toPascalCase(icon.name);

  if (uniqueIcons.has(componentName)) {
    duplicates.push({
      componentName,
      first: uniqueIcons.get(componentName),
      duplicate: icon
    });
  } else {
    uniqueIcons.set(componentName, {
      ...icon,
      componentName
    });
  }
});

if (duplicates.length > 0) {
  console.log(`\nWarning: Found ${duplicates.length} duplicate component names:`);
  duplicates.forEach(({ componentName, first, duplicate }) => {
    console.log(`  - ${componentName}: ${first.category}/${first.name} vs ${duplicate.category}/${duplicate.name}`);
  });
  console.log('  (Keeping first occurrence only)\n');
}

// Generate component for each unique icon
let generatedCount = 0;
const exportStatements = [];

uniqueIcons.forEach((icon) => {
  const { componentName, outline, solid } = icon;

  // Process outline and solid SVG content
  const { innerContent: outlineSvg, viewBox: outlineViewBox } = processSvgContent(outline, false);
  const { innerContent: solidSvg, viewBox: solidViewBox, isStrokeBased } = processSvgContent(solid, true);

  if (!outlineSvg) {
    console.warn(`Skipping ${componentName}: no outline SVG content`);
    return;
  }

  const componentCode = generateComponent(componentName, outlineSvg, solidSvg, outlineViewBox, solidViewBox, isStrokeBased);
  const componentPath = path.join(componentsDir, `${componentName}.js`);
  const dtsPath = path.join(componentsDir, `${componentName}.d.ts`);

  fs.writeFileSync(componentPath, componentCode);

  // Generate TypeScript declaration file
  const dtsContent = `import { IconComponent } from '../types';
declare const ${componentName}: IconComponent;
export default ${componentName};
`;
  fs.writeFileSync(dtsPath, dtsContent);

  exportStatements.push(`exports.${componentName} = require('./icons/${componentName}.js');`);
  generatedCount++;
});

console.log(`Generated ${generatedCount} unique icon components in ${componentsDir}`);

// Generate index.js with all exports (CommonJS)
const indexContent = `// Auto-generated icon exports
// This file is generated by scripts/generateIconComponents.js
// DO NOT EDIT MANUALLY
'use strict';

// Generic Icon component (for dynamic usage)
exports.Icon = require('./Icon.js');

// Individual icon components (for direct usage with tree-shaking)
${exportStatements.join('\n')}
`;

const indexPath = path.join(__dirname, '../index.js');
fs.writeFileSync(indexPath, indexContent);

// Generate index.d.ts with all TypeScript exports
const typeExports = Array.from(uniqueIcons.values()).map(icon =>
  `export { default as ${icon.componentName} } from './icons/${icon.componentName}';`
);

const indexDtsContent = `// Auto-generated TypeScript declarations
// This file is generated by scripts/generateIconComponents.js
// DO NOT EDIT MANUALLY

export { default as Icon } from './Icon';
export type { IconProps, IconComponent, DynamicIconProps } from './types';
export type { DynamicIconProps as IconDynamicProps } from './Icon';

// Individual icon components
${typeExports.join('\n')}
`;

const indexDtsPath = path.join(__dirname, '../index.d.ts');
fs.writeFileSync(indexDtsPath, indexDtsContent);

console.log(`\nGenerated ${indexPath} with ${exportStatements.length} icon exports`);
console.log(`Generated ${indexDtsPath} with TypeScript declarations`);
console.log('\nUsage examples:');
console.log('  import { Airplay, Heart, Star } from "unicon";');
console.log('  <Airplay size={44} strokeWidth={0.8} color="#4f4e45" />');
console.log('  <Heart size={44} strokeWidth={0.8} color="#e74c3c" fill />');
