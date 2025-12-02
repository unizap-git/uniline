'use strict';

var React = require('react');

function Skating(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M44,4h-16v8h16V4Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M44,10h-16c-1.2,0-2,0.8-2,2v4h-5c1.2,0,2,0.8,2,2v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2h-7c1.2,0,2,0.8,2,2v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2h-2c-5.6,0-10,4.4-10,10v6c0,3.4,2.6,6,6,6h34c2.2,0,4-1.8,4-4V12c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   <path d="M14,44v-8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M36,44v-8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M23,18h-11" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M44,44H6c-1.2,0-2-1-2-2v-1.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 4H28V12H44V4Z" stroke-miterlimit="2"/><path d="M44 12V34C44 35.11 43.11 36 42 36H8C5.79 36 4 34.21 4 32V26C4 21.58 7.58 18 12 18H28V12H44Z" stroke-miterlimit="2"/><path d="M14 24V18" stroke-miterlimit="2"/><path d="M21 24V18" stroke-miterlimit="2"/><path d="M14 44V36" stroke-miterlimit="2"/><path d="M36 44V36" stroke-miterlimit="2"/><path d="M23 18L12 18" stroke-miterlimit="2"/><path d="M44 43.9999H6C4.89 43.9999 4 43.0999 4 41.9999V40.6299" stroke-miterlimit="2"/>';
    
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

module.exports = Skating;
