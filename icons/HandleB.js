'use strict';

var React = require('react');

function HandleB(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M28,18c0-1.6-1.4-3-3.2-3h-4.8v6h4.8c1.8,0,3.2-1.4,3.2-3Z" fill="__FILL_COLOR__"/>   <path d="M26.8,25h-6.8v8h6.8c1.8,0,3.2-1.8,3.2-4s-1.4-4-3.2-4Z" fill="__FILL_COLOR__"/>   <path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM26.8,37h-8.8c-1.2,0-2-0.8-2-2V13c0-1.2 0.8-2,2-2h6.8c4,0,7.2,3.2,7.2,7s-0.6,3-1.4,4.2c2,1.4,3.4,4,3.4,6.8,0,4.4-3.2,8-7.2,8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="20"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24.7918 23C27.6682 23 30 20.7614 30 18C30 15.2386 27.6682 13 24.7918 13H18V23H24.7918Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M26.831 35C29.6857 35 32 32.3137 32 29C32 25.6863 29.6857 23 26.831 23H18V35H26.831Z"/>';
    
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

module.exports = HandleB;
