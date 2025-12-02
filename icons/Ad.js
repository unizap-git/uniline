'use strict';

var React = require('react');

function Ad(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM22.6,33c0,0-0.4,0-0.6,0-0.8,0-1.6-0.6-2-1.4l-0.4-1.6h-3.2l-0.4 1.6c-0.4 1-1.4 1.6-2.4 1.4-1-0.4-1.6-1.4-1.4-2.4l0.8-3s0,0,0,0l3.2-11c0.2-0.8 1-1.4,2-1.4s1.6 0.6,2,1.4l3.2,11s0,0,0,0l0.8,3c0.4 1-0.4,2.2-1.4,2.4ZM27,33c-1.2,0-2-0.8-2-2v-14c0-1.2 0.8-2,2-2,6.2,0,10,3.4,10,9s-3.8,9-10,9Z" fill="__FILL_COLOR__"/>   <path d="M29,19.2v9.6c2.6-0.6,4-2.2,4-4.8s-1.4-4.4-4-4.8Z" fill="__FILL_COLOR__"/>   <polygon points="17.6 26 18.4 26 18 24.2 17.6 26" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="20"/><path d="M38 38L35 35"/><path d="M10 10L13 13"/><path d="M21.1429 28L18 17L14.8571 28H21.1429Z"/><path d="M14 31L14.8571 28M22 31L21.1429 28M21.1429 28L18 17L14.8571 28M21.1429 28H14.8571"/><path d="M35 24C35 29 31.4183 31 27 31V17C31.4183 17 35 19 35 24Z"/>';
    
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

module.exports = Ad;
