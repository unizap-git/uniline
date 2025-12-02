'use strict';

var React = require('react');

function VideoTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M39,6H9c-1.6,0-3 1.4-3,3v30c0,1.6 1.4,3,3,3h30c1.6,0,3-1.4,3-3V9c0-1.6-1.4-3-3-3Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,26.2l-10.4-6c-0.6-0.4-1.4-0.4-2,0s-1 1-1 1.8v12.2c0,0.8 0.4 1.4 1 1.8 0.4,0,0.6 0.2 1 0.2s0.6,0,1-0.2l10.4-6c0.6-0.4 1-1 1-1.8s-0.4-1.4-1-1.8Z" fill="__FILL_COLOR__"/>   <path d="M6,15h36" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M33,6l-6,9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M21,6l-6,9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 6H9C7.34315 6 6 7.34315 6 9V39C6 40.6569 7.34315 42 9 42H39C40.6569 42 42 40.6569 42 39V9C42 7.34315 40.6569 6 39 6Z"/><path d="M20.5 28V21.9378L25.75 24.9689L31 28L25.75 31.0311L20.5 34.0622V28Z"/><path d="M6 15H42"/><path d="M33 6L27 15"/><path d="M21 6L15 15"/>';
    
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

module.exports = VideoTwo;
