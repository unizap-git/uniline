'use strict';

var React = require('react');

function Calendar(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M5,9c0-1.2 0.8-2,2-2h34c1.2,0,2,0.8,2,2v10H5v-10Z" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M16,4v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,4v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M43,17H5c-1.2,0-2,0.8-2,2v21c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4v-21c0-1.2-0.8-2-2-2ZM20,36h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM20,28h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM34,36h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM34,28h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 19H43V40C43 41.1046 42.1046 42 41 42H7C5.89543 42 5 41.1046 5 40V19Z"/><path d="M5 9C5 7.89543 5.89543 7 7 7H41C42.1046 7 43 7.89543 43 9V19H5V9Z"/><path d="M16 4V12"/><path d="M32 4V12"/><path d="M28 34H34"/><path d="M14 34H20"/><path d="M28 26H34"/><path d="M14 26H20"/>';
    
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

module.exports = Calendar;
