'use strict';

var React = require('react');

function AngryFace(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM13.2,18.4c0.4-1 1.6-1.6,2.6-1l4,2c1 0.4 1.4 1.6 0.8,2.6s-1 1.2-1.8 1.2-0.8-0.2-0.8-0.2l-4-2c-1-0.4-1.4-1.6-0.8-2.6h0ZM32.2,36.8c-0.2,0-1 0.2-1.2 0.2-0.8,0-1.4-0.4-1.8-1,0,0-1.6-3-5.2-3s-5.2,2.8-5.2,3c-0.6 1-1.8 1.4-2.6 0.8s-1.4-1.6-0.8-2.6,2.6-5.2,8.8-5.2,8.6,4.8,8.8,5.2c0.4 1,0,2.2-0.8,2.6h0ZM33.8,20.6l-4,2.2c-0.2,0-0.6 0.2-0.8 0.2-0.8,0-1.4-0.4-1.8-1.2-0.4-1,0-2.2 0.8-2.6l4-2c1-0.4,2.2,0,2.6 0.8 0.4 1,0,2.2-0.8,2.6h0Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M31 35C31 35 29 31 24 31C19 31 17 35 17 35"/><path d="M33 19L29 21"/><path d="M15 19L19 21"/>';
    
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

module.exports = AngryFace;
