'use strict';

var React = require('react');

function VirtualRealityGlasses(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43,14H5c-1.6,0-3 1.4-3,3v22c0,1.6 1.4,3,3,3h13c0.6,0,1-0.2 1.4-0.6l4.6-4.6,4.6,4.6c0.4 0.4 0.8 0.6 1.4 0.6h13c1.6,0,3-1.4,3-3v-22c0-1.6-1.4-3-3-3ZM14,34c-3.4,0-6-2.6-6-6s2.6-6,6-6,6,2.6,6,6-2.6,6-6,6ZM34,34c-3.4,0-6-2.6-6-6s2.6-6,6-6,6,2.6,6,6-2.6,6-6,6Z" fill="__FILL_COLOR__"/>   <path d="M6,10h36H6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M6,10h36" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 16H43C43.5523 16 44 16.4477 44 17V39C44 39.5523 43.5523 40 43 40H30L24.0083 34.0013L18 40H5C4.44772 40 4 39.5523 4 39V17C4 16.4477 4.44772 16 5 16Z"/><path d="M14 32C16.2091 32 18 30.2091 18 28C18 25.7909 16.2091 24 14 24C11.7909 24 10 25.7909 10 28C10 30.2091 11.7909 32 14 32Z"/><path d="M34 32C36.2091 32 38 30.2091 38 28C38 25.7909 36.2091 24 34 24C31.7909 24 30 25.7909 30 28C30 30.2091 31.7909 32 34 32Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M6 10H42H6Z"/><path d="M6 10H42"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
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

module.exports = VirtualRealityGlasses;
