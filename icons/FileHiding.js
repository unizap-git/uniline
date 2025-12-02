'use strict';

var React = require('react');

function FileHiding(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30,4l10,10" fill="none"/>   <path d="M40,12h-8V4c0-1.2-0.8-2-2-2H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V14c0-1.2-0.8-2-2-2ZM34.6,31.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-2.2-2.2c-0.2,0-0.6 0.4-0.8 0.4l0.6,2.6c0.2 1-0.4,2.2-1.4,2.4,0,0-0.4,0-0.6,0-0.8,0-1.6-0.6-2-1.4l-0.6-2.6c-0.4,0-0.6,0-1,0s-0.6,0-1,0l-0.6,2.6c-0.2 0.8-1 1.4-2,1.4s-0.4,0-0.6,0c-1-0.2-1.8-1.4-1.4-2.4l0.6-2.6c-0.2,0-0.6-0.2-0.8-0.4l-2,2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l2-2c-0.6-1-1.2-2-1.4-3-0.4-1 0.2-2.2 1.4-2.6 1-0.4,2.2 0.2,2.6 1.4 0.2 0.6 0.6 1.4 1,2,1.2 1.6,3,2.6,5.2,2.6s4-1,5.2-2.6c0.4-0.6 0.8-1.2 1-2,0.4-1 1.4-1.6,2.4-1.4 1 0.4 1.6 1.4 1.4,2.4-0.4 1-0.8,2-1.4,3l2.2,2.2c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 44H38C39.1046 44 40 43.1046 40 42V14H30V4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44Z"/><path d="M30 4L40 14"/><path d="M16 23C16.2821 23.9145 16.7095 24.7628 17.2546 25.5166C18.7827 27.63 21.2351 29 24 29C26.7649 29 29.2173 27.63 30.7454 25.5166C31.2905 24.7628 31.7179 23.9145 32 23"/><path d="M21.5215 29.0684L20.4862 32.9321"/><path d="M26.4863 29.0684L27.5216 32.9321"/><path d="M30.3535 27.3536L33.1819 30.182"/><path d="M15 30.0103L17.8285 27.1819"/>';
    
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

module.exports = FileHiding;
