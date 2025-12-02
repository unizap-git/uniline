'use strict';

var React = require('react');

function Copyright(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,19h-2v3h1s0,0,0,0h1c1.8,0,2-1,2-1.6s-0.2-1.6-2-1.6Z" fill="__FILL_COLOR__"/>   <path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM29.6,29.8c0.6 0.8 0.4,2.2-0.4,2.8-0.4 0.2-0.8 0.4-1.2 0.4-0.6,0-1.2-0.2-1.6-0.8l-4.4-6.2v5c0,1.2-0.8,2-2,2s-2-0.8-2-2v-14c0-1.2 0.8-2,2-2h4c4,0,6,2.8,6,5.6s-1.2,4.2-3.4,5l3,4.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="20"/><path d="M24 17H20V24H23H24C27 24 28 22 28 20.5C28 19 27 17 24 17Z"/><path d="M20 31V24M20 24L20 17H24C27 17 28 19 28 20.5C28 22 27 24 24 24H23M20 24H23M28 31L23 24"/>';
    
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

module.exports = Copyright;
