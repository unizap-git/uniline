'use strict';

var React = require('react');

function Plan(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M5,10c0-1.2 0.8-2,2-2h34c1.2,0,2,0.8,2,2v9H5v-9Z" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M43,17H5c-1.2,0-2,0.8-2,2v22c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4v-22c0-1.2-0.8-2-2-2ZM35.4,26.4l-12,12c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-6-6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l4.6,4.6,10.6-10.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M16,5v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M32,5v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 19H43V41C43 42.1046 42.1046 43 41 43H7C5.89543 43 5 42.1046 5 41V19Z"/><path d="M5 10C5 8.89543 5.89543 8 7 8H41C42.1046 8 43 8.89543 43 10V19H5V10Z"/><path d="M16 31L22 37L34 25"/><path d="M16 5V13"/><path d="M32 5V13"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Plan;
