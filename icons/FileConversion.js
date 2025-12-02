'use strict';

var React = require('react');

function FileConversion(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30,4l10,10" fill="none"/>   <path d="M40,12h-8V4c0-1.2-0.8-2-2-2H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V14c0-1.2-0.8-2-2-2ZM31,33h-9.2l1.6 1.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-5-5c0,0-0.4-0.4-0.4-0.6-0.2-0.4-0.2-1,0-1.6 0.2-0.4 0.6-0.8 1-1 0.2,0,0.6,0,0.8,0h14c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM32.8,25.8c-0.2 0.4-0.6 0.8-1 1-0.2,0-0.6,0-0.8,0h-14c-1.2,0-2-0.8-2-2s0.8-2,2-2h9.2l-1.6-1.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l5,5c0,0,0.4 0.4 0.4 0.6 0.2 0.4 0.2 1,0,1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 44H38C39.1046 44 40 43.1046 40 42V14H30V4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44Z"/><path d="M30 4L40 14"/><path d="M17 25L31 25"/><path d="M17 31L31 31"/><path d="M31 25L26 20"/><path d="M22 36L17 31"/>';
    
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

module.exports = FileConversion;
