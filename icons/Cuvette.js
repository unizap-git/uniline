'use strict';

var React = require('react');

function Cuvette(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M40.4,37.6l-3.6-3.6-3.6-3.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M40.4,37.6l-3.6-3.6-3.6-3.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M14.4,30.4l-3.6,3.6-3.6,3.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M14.4,30.4l-3.6,3.6-3.6,3.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M18,4h12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M45.4,39.6l-13.4-13.4V10c0-1.2-0.8-2-2-2h-12c-1.2,0-2,0.8-2,2v16.2l-13.4,13.4c-0.4 0.4-0.6 0.8-0.6 1.4v3c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-3c0-0.6-0.2-1-0.6-1.4ZM26,28c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1ZM26,21c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3Z" fill="__FILL_COLOR__"/>   <path d="M10,35h28" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M18 10H30V27L44 41V44H4V41L18 27V10Z"/><path d="M40.5 37.5L37 34L33.5 30.5"/><path d="M40.5 37.5L37 34L33.5 30.5"/><path d="M14.5 30.5L11 34L7.5 37.5"/><path d="M14.5 30.5L11 34L7.5 37.5"/><path d="M18 4H30"/><path d="M24 27V28"/><path d="M24 18V21"/><path d="M10 35H38"/>';
    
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

module.exports = Cuvette;
