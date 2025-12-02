'use strict';

var React = require('react');

function ConfoundedFace(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM27.6,18.6l3-3c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-1.6 1.6 1.6 1.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-3-3c-0.8-0.8-0.8-2,0-2.8ZM14.6,18.4c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l3,3c0.8 0.8 0.8,2,0,2.8l-3,3c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l1.6-1.6-1.6-1.6ZM34.4,32.4l-3,3c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-1.6-1.6-1.6 1.6c-0.8 0.8-2,0.8-2.8,0l-1.6-1.6-1.6 1.6c-0.8 0.8-2,0.8-2.8,0l-3-3c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l1.6 1.6 1.6-1.6c0.8-0.8,2-0.8,2.8,0l1.6 1.6 1.6-1.6c0.8-0.8,2-0.8,2.8,0l1.6 1.6 1.6-1.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M32 17L29 20L32 23"/><path d="M16 17L19 20L16 23"/><path d="M15 31L18 34L21 31L24 34L27 31L30 34L33 31"/>';
    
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

module.exports = ConfoundedFace;
