'use strict';

var React = require('react');

function MilkOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M32,20H6c-1.2,0-2,0.8-2,2v22c0,1.2 0.8,2,2,2h26c1.2,0,2-0.8,2-2v-22c0-1.2-0.8-2-2-2ZM26,38c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4.4l-1.4 1.8c-0.8 1-2.4 1-3,0l-1.4-1.8v4.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-10c0-0.8 0.6-1.6 1.4-1.8 0.8-0.2 1.6,0,2.2 0.6l3.4,4.2,3.4-4.2c0.6-0.6 1.4-0.8,2.2-0.6 0.8 0.2 1.4 1 1.4 1.8v10Z" fill="__FILL_COLOR__"/>   <path d="M42,20l-12-10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M20,6v6l10-2v-6l-10,2Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,22l10-2v21l-10,3v-22Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M19.4,12l-13.4,10h26l-12.6-10Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="22" width="26" height="22"/><path d="M14 38V28L19 34L24 28V38"/><path d="M42 20L30 10"/><path d="M20 6V12L30 10V4L20 6Z"/><path d="M32 22L42 20V41L32 44V22Z"/><path d="M19.4815 12L6 22H32L19.4815 12Z"/>';
    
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

module.exports = MilkOne;
