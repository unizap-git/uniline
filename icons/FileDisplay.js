'use strict';

var React = require('react');

function FileDisplay(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30,4l10,10" fill="none"/>   <path d="M40,12h-8V4c0-1.2-0.8-2-2-2H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V14c0-1.2-0.8-2-2-2ZM34.6,29.2c0,0.2-4.6,6.8-10.6,6.8s-10.4-6.6-10.6-6.8c-0.4-0.6-0.4-1.6,0-2.2,0-0.2,4.6-6.8,10.6-6.8s10.4,6.6,10.6,6.8c0.4 0.6 0.4 1.6,0,2.2Z" fill="__FILL_COLOR__"/>   <path d="M24,30c1.2,0,2-0.8,2-2s-0.8-2-2-2-2,0.8-2,2,0.8,2,2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 44H38C39.1046 44 40 43.1046 40 42V14H30V4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44Z"/><path d="M30 4L40 14"/><path d="M24 34C28.9706 34 33 28 33 28C33 28 28.9706 22 24 22C19.0294 22 15 28 15 28C15 28 19.0294 34 24 34Z"/><path d="M24 30C25.1046 30 26 29.1046 26 28C26 26.8954 25.1046 26 24 26C22.8954 26 22 26.8954 22 28C22 29.1046 22.8954 30 24 30Z"/>';
    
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

module.exports = FileDisplay;
