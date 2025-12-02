'use strict';

var React = require('react');

function GolfCourse(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,22c-12.4,0-22,5.2-22,12s9.6,12,22,12,22-5.2,22-12-9.6-12-22-12ZM32,38c-2.2,0-4-1.8-4-4s1.8-4,4-4,4,1.8,4,4-1.8,4-4,4Z" fill="__FILL_COLOR__"/>   <path d="M24,9l-11-5v10l11-5Z" fill="__FILL_COLOR__"/>   <path d="M13,34V14M13,14V4l11,5-11,5Z" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<ellipse cx="24" cy="34" rx="20" ry="10"/><circle cx="32" cy="34" r="2"/><path d="M24 9L13 4V14L24 9Z"/><path d="M13 34V14M13 14V4L24 9L13 14Z"/>';
    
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

module.exports = GolfCourse;
