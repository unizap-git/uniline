'use strict';

var React = require('react');

function IntermediateMode(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.4,22.6l-4.6-4.6v-8.6c0-1.2-0.8-2-2-2h-8.6l-4.6-4.6c-0.8-0.8-2-0.8-2.8,0l-4.6,4.6h-8.6c-1.2,0-2,0.8-2,2v8.6l-4.6,4.6c-0.8 0.8-0.8,2,0,2.8l4.6,4.6v8.6c0,1.2 0.8,2,2,2h8.6l4.6,4.6c0.4 0.4 1 0.6 1.4 0.6s1,0,1.4-0.6l4.6-4.6h8.6c1.2,0,2-0.8,2-2v-8.6l4.6-4.6c0.8-0.8 0.8-2,0-2.8ZM24.2,34s0,0-0.2,0c-1,0-1.8-0.8-2-1.8,0-1 0.6-2,1.8-2.2,3-0.4,5.2-3,5.2-6s-2.4-5.6-5.2-6c-1,0-1.8-1.2-1.8-2.2,0-1 1.2-1.8,2.2-1.8,5 0.6,8.8,5,8.8,10s-3.8,9.4-8.8,10Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24.0033 4L29.2737 9.27038H38.7296V18.7263L44 23.9967L38.7296 29.2737V38.7296H29.2737L24.0033 44L18.7264 38.7296H9.27036V29.2737L4 23.9967L9.27036 18.7263V9.27038H18.7264L24.0033 4Z" stroke-miterlimit="10"/><path d="M24 16C27.9932 16.5 31 20 31 24C31 28 28 31.5 24 31.9549" stroke-miterlimit="10"/>';
    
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

module.exports = IntermediateMode;
