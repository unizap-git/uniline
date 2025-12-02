'use strict';

var React = require('react');

function Cat(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44.2,29h-0.4c0-1 0.2-2,0.2-3V8.4c0-1.6-1-3-2.4-3.6-1.4-0.6-3.2-0.4-4.4 0.6l-4.8,4.2c-5.4-2.2-11.8-2.2-17.2,0l-4.8-4.2c-1.2-1-2.8-1.4-4.4-0.6-1.4 0.6-2.4,2-2.4,3.6v17.6c0,1,0,2,0.2,3h-0.4c-1.2,0-2,1-1.8,2.2,0,1 1 1.8,2,1.8s0,0,0,0h1.4c0.8 1.6,2,3.4,3.4,4.8l-2.8 1.4c-1 0.4-1.4 1.6-0.8,2.6s1 1.2 1.8 1.2 0.6,0,0.8-0.2l4.4-2.2c3.2,2.2,7.4,3.4,11.6,3.4s8.4-1.2,11.6-3.4l4.4,2.2c0.2,0,0.6 0.2 0.8 0.2 0.8,0,1.4-0.4 1.8-1.2 0.4-1,0-2.2-0.8-2.6l-2.8-1.4c1.4-1.4,2.6-3.2,3.4-5h1.4c0,0,0,0,0,0,1,0,2-0.8,2-1.8,0-1.2-0.8-2-1.8-2.2ZM18,24c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM24,30c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM30,24c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 26C42 34.8366 33.9411 42 24 42C14.0589 42 6 34.8366 6 26M15 12.1405C17.6476 10.7792 20.7214 10 24 10C27.2786 10 30.3524 10.7792 33 12.1405"/><path d="M6 26V8.48814C6 6.757 8.05005 5.84346 9.33729 7.00098L15 12.093"/><path d="M42 26V8.48814C42 6.757 39.9499 5.84346 38.6627 7.00098L33 12.093"/><circle cx="30" cy="22" r="2"/><circle cx="18" cy="22" r="2"/><circle cx="24" cy="28" r="2"/><path d="M16 30L4 31"/><path d="M19 35L7 41"/><path d="M32 30L44 31"/><path d="M29 35L41 41"/>';
    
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

module.exports = Cat;
