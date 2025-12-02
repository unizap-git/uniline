'use strict';

var React = require('react');

function UmbrellaTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M27,24v13.2c0,1.8-0.4,6.8-4,6.8s-4-4.4-4-5.6" fill="none"/>   <path d="M24,2C8.2,2,2.8,16.2,2,23.8c0,0.6,0,1.2 0.6 1.6s1 0.6 1.4 0.6h40c0.6,0,1-0.2 1.4-0.6s0.6-1 0.6-1.6c-0.8-7.6-6.2-21.8-22-21.8ZM30.6,12.4l-6,7c-0.4 0.4-0.8 0.6-1.4 0.6,0,0,0,0,0,0-0.6,0-1-0.2-1.4-0.6l-4-4c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.4,2.4,4.6-5.4c0.8-0.8,2-1,2.8-0.2 0.8 0.8 1,2,0.2,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M27 24V37.125C27 39 26.6379 44 23 44C19.5714 44 19 39.625 19 38.375"/><path d="M24 4C38.5 4 43.375 17.3333 44 24H4C4.625 17.3333 9.5 4 24 4Z"/><path d="M19 14L23 18L29 11"/>';
    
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

module.exports = UmbrellaTwo;
