'use strict';

var React = require('react');

function LedDiode(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M6,24c0-1.2 0.8-2,2-2h32c1.2,0,2,0.8,2,2v6H6v-6Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,30v14" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M29,30v14" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,2c-8.8,0-16,7.2-16,16v4c0,1.2 0.8,2,2,2h28c1.2,0,2-0.8,2-2v-4c0-8.8-7.2-16-16-16ZM24,18c-2.8,0-5-2.2-5-5s2.2-5,5-5,5,2.2,5,5-2.2,5-5,5Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 24C6 22.8954 6.89543 22 8 22H40C41.1046 22 42 22.8954 42 24V30H6V24Z"/><path d="M19 30V44"/><path d="M29 30V44"/><path d="M24 4C16.268 4 10 10.268 10 18V22H38V18C38 10.268 31.732 4 24 4Z"/><circle cx="24" cy="13" r="3"/>';
    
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

module.exports = LedDiode;
