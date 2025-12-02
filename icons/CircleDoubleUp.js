'use strict';

var React = require('react');

function CircleDoubleUp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM32.4,32.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-5.6-5.6-5.6,5.6c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8l7-7c0.8-0.8,2-0.8,2.8,0l7,7c0.8 0.8 0.8,2,0,2.8ZM32.4,23.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-5.6-5.6-5.6,5.6c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8l7-7c0.8-0.8,2-0.8,2.8,0l7,7c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M31 22L24 15L17 22"/><path d="M31 31L24 24L17 31"/>';
    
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

module.exports = CircleDoubleUp;
