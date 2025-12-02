'use strict';

var React = require('react');

function WatermelonOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42.8,33L25.8,3c-0.8-1.2-2.8-1.2-3.4,0L5.2,33c-0.4 0.8-0.2,2,0.4,2.6 0.2,0,5.6,4.6,18.2,4.6s18-4.4,18.2-4.6c0.8-0.6 1-1.6 0.4-2.6ZM21,25c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM22,17c0-1.2 0.8-2,2-2s2,0.8,2,2-0.8,2-2,2-2-0.8-2-2ZM27,25c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M41,40s-5,4-17,4-17-4-17-4" fill="none" stroke-miterlimit="2"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 4L41 33.92C41 33.92 36.0457 38 24 38C11.9543 38 7 33.92 7 33.92L24 4Z"/><circle cx="24" cy="17" r="2"/><circle cx="27" cy="23" r="2"/><circle cx="21" cy="23" r="2"/><path d="M41 39.9199C41 39.9199 36.0457 43.9999 24 43.9999C11.9543 43.9999 7 39.9199 7 39.9199"/>';
    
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

module.exports = WatermelonOne;
