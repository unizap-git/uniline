'use strict';

var React = require('react');

function SmilingFaceWithSquintingEyes(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM12.6,23c-1-0.2-1.8-1.4-1.4-2.4 0.6-2,2.4-5.6,6-5.6s5.4,3.4,6,5.6c0.2 1-0.4,2.2-1.4,2.4h-0.4c-0.8,0-1.8-0.6-2-1.6,0,0-0.8-2.4-2-2.4s-2,2.4-2,2.4c0,1-1.4,2-2.4 1.6h-0.4ZM32.8,31.8c0,0.2-2.6,5.2-8.8,5.2s-8.6-4.8-8.8-5.2c-0.4-1,0-2.2 0.8-2.6 1-0.4,2.2,0,2.6 0.8,0,0,1.6,2.8,5.2,2.8s5.2-2.8,5.2-3c0.6-1 1.8-1.4,2.6-0.8s1.8 1.8 1.2,2.8h0ZM35.4,23h-0.4c-0.8,0-1.8-0.6-2-1.6,0,0-0.8-2.4-2-2.4s-2,2.4-2,2.4c-0.2 1-1.4 1.8-2.4 1.4-1-0.2-1.8-1.4-1.4-2.4 0.6-2,2.4-5.6,6-5.6s5.4,3.4,6,5.6c0.2 1-0.4,2.2-1.4,2.4h-0.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M31 31C31 31 29 35 24 35C19 35 17 31 17 31"/><path d="M21 21C21 21 20 17 17 17C14 17 13 21 13 21"/><path d="M35 21C35 21 34 17 31 17C28 17 27 21 27 21"/>';
    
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

module.exports = SmilingFaceWithSquintingEyes;
