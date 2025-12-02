'use strict';

var React = require('react');

function AdobeIllustrate(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<polygon points="18.8 25 21.2 25 20 21.4 18.8 25" fill="__FILL_COLOR__"/>   <path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM26.6,34.8c-0.2,0-0.4,0-0.6,0-0.8,0-1.6-0.6-1.8-1.4l-1.6-4.6h-5.2l-1.6,4.6c-0.2 0.8-1 1.4-1.8 1.4s-0.4,0-0.6,0c-1-0.4-1.6-1.4-1.2-2.6l6-18s0,0,0,0c0,0,0-0.2 0.2-0.4,0,0,0-0.2 0.2-0.2,0,0,0,0,0.2-0.2,0,0,0.2,0,0.4-0.2,0,0,0,0,0,0,0,0,0,0,0.2,0,0,0,0.2,0,0.4,0,0,0,0.2,0,0.4,0,0,0,0,0,0.2,0,0,0,0,0,0,0,0,0,0.2,0,0.4 0.2,0,0,0.2,0,0.2 0.2,0,0,0,0,0.2 0.2,0,0,0,0.2 0.2 0.4,0,0,0,0,0,0l6,18c0.4 1-0.2,2.2-1.2,2.6ZM34,33c0,1.2-0.8,2-2,2s-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8ZM34,20c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 6H9C7.34315 6 6 7.34315 6 9V39C6 40.6569 7.34315 42 9 42H39C40.6569 42 42 40.6569 42 39V9C42 7.34315 40.6569 6 39 6Z"/><path d="M20 15L14 33"/><path d="M32 33V25"/><path d="M32 20V19"/><path d="M20 15L26 33"/><path d="M16 27H24"/>';
    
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

module.exports = AdobeIllustrate;
