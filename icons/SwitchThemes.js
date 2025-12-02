'use strict';

var React = require('react');

function SwitchThemes(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M31,44h-12.4c-1.8,0-3.8-0.6-5.2-2.4-1-1.2-1.6-3-1.6-5.6v-11" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M4,33l8-8,8,8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M45.4,2.6c-0.4-0.4-0.8-0.6-1.4-0.6h-21c-1.2,0-2,0.8-2,2v23c0,1.2 0.8,2,2,2h21c1.2,0,2-0.8,2-2V4c0-0.6-0.2-1-0.6-1.4ZM37,21h-7c-1.2,0-2-0.8-2-2s0.8-2,2-2h7c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM37,14h-7c-1.2,0-2-0.8-2-2s0.8-2,2-2h7c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M23 4V27H43.9933L44 4H23Z"/><path d="M31.0049 43.9998C24.6752 43.9998 20.5595 43.9998 18.6579 43.9998C16.9557 43.9998 14.9159 43.4318 13.5475 41.6126C12.6229 40.3832 12.0049 38.5826 12.0049 35.9998C12.0049 31.7298 12.0049 28.063 12.0049 24.9995"/><path d="M4 32.9998L12.0046 24.9995L20.0138 32.9998"/><path d="M30 19H37"/><path d="M30 12H37"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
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

module.exports = SwitchThemes;
