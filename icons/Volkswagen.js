'use strict';

var React = require('react');

function Volkswagen(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM15.2,4.2c1-0.4,2.2,0,2.6 1l5.4,11.8h1.4l5.4-11.8c0.4-1 1.6-1.4,2.6-1 1 0.4 1.4 1.6 1,2.6l-6,13c-0.4 0.8-1 1.2-1.8 1.2h-4c-0.8,0-1.4-0.4-1.8-1.2l-6-13c-0.4-1,0-2.2 1-2.6ZM33.8,37.8c-0.2 0.8-1 1.2-1.8 1.2,0,0,0,0,0,0-0.8,0-1.4-0.4-1.8-1l-5.4-10h-1.6l-5.4,10c-0.4 0.6-1.2 1-1.8 1-0.8,0-1.4-0.6-1.8-1.2L5.2,14.8c-0.4-1,0-2.2 1.2-2.6 1-0.4,2.2,0,2.6 1.2l7.4,19,4-7.2c0.4-0.6 1-1 1.8-1h4c0.8,0,1.4 0.4 1.8 1l4,7.2,7.4-19c0.4-1 1.6-1.6,2.6-1.2 1 0.4 1.6 1.6 1.2,2.6l-9,23Z" fill="__FILL_COLOR__"/>   <path d="M44,26c-1.2,0-2-0.8-2-2,0-5.2-2.2-10-6-13.6-3.2-3-7.6-4.4-12-4.4s-8.6 1.6-12,4.4c-3.8,3.4-6,8.4-6,13.6s-0.8,2-2,2-2-0.8-2-2c0-6.4,2.8-12.4,7.4-16.4,4-3.6,9.2-5.6,14.6-5.6s10.6,2,14.6,5.6c4.8,4.2,7.4,10.2,7.4,16.4s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M7 14L16 37L22 26H26L32 37L41 14"/><path d="M16 6L22 19H26L32 6"/><path d="M44 24C44 18.0265 41.3812 12.6647 37.2291 9C33.7035 5.88818 29.0722 4 24 4C18.9278 4 14.2965 5.88818 10.7709 9C6.61877 12.6647 4 18.0265 4 24"/>';
    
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

module.exports = Volkswagen;
