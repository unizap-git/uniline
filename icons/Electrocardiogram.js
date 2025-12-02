'use strict';

var React = require('react');

function Electrocardiogram(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM37,30.2h-4c-0.6,0-1-0.2-1.4-0.6l-1.4-1.4-3.4,7.6c-0.4 0.8-1 1.2-1.8 1.2s0,0-0.2,0c-0.8,0-1.6-0.8-1.8-1.6l-2.2-13.6-2,6.8c-0.2 0.8-1 1.4-2,1.4h-5.6c-1.2,0-2-0.8-2-2s0.8-2,2-2h4.2l4.2-13.8c0.2-0.8 1.2-1.4,2-1.4 1,0,1.6 0.8 1.8 1.6l2.6,15.4 1.8-4.2c0.2-0.6 0.8-1 1.4-1.2 0.6,0,1.4,0,1.8 0.6l2.8,3h3.2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M11 28.1321H16.6845L21.2234 13L24.8953 35L29.4483 24.6175L32.9127 28.1321H37"/>';
    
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

module.exports = Electrocardiogram;
