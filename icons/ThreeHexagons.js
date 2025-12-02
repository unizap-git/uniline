'use strict';

var React = require('react');

function ThreeHexagons(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24 27L14 21L4 27V39L14 45L24 39V27Z" fill="__FILL_COLOR__"/><path d="M44 27L34 21L24 27V39L34 45L44 39V27Z" fill="__FILL_COLOR__"/><path d="M34 9L24 3L14 9V21L24 27L34 21V9Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 27L14 21L4 27V39L14 45L24 39V27Z"/><path d="M44 27L34 21L24 27V39L34 45L44 39V27Z"/><path d="M34 9L24 3L14 9V21L24 27L34 21V9Z"/>';
    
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

module.exports = ThreeHexagons;
