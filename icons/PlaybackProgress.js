'use strict';

var React = require('react');

function PlaybackProgress(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M44,3H4c-1.2,0-2,0.8-2,2v26c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V5c0-1.2-0.8-2-2-2ZM29.2,19.6l-6,4c-0.4 0.2-0.8 0.4-1.2 0.4s-0.6,0-1-0.2c-0.6-0.4-1-1-1-1.8v-8c0-0.8 0.4-1.4 1-1.8 0.6-0.4 1.4-0.4,2,0l6,4c0.6 0.4 0.8 1 0.8 1.6s-0.4 1.2-0.8 1.6Z" fill="__FILL_COLOR__"/>   <path d="M11,40h-5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M17,40h25" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M17,40c0,1.6-1.4,3-3,3s-3-1.4-3-3 1.4-3,3-3,3 1.4,3,3Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="5" width="40" height="26"/><path d="M22 14L28 18L22 22V14Z"/><path d="M11 40H6"/><path d="M17 40H42"/><path d="M17 40C17 41.6569 15.6569 43 14 43C12.3431 43 11 41.6569 11 40C11 38.3431 12.3431 37 14 37C15.6569 37 17 38.3431 17 40Z"/>';
    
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

module.exports = PlaybackProgress;
