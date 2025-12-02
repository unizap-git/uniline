'use strict';

var React = require('react');

function IwatchOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M27,14h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M21,36h6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M35,21v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M33,10h-9c1.2,0,2,0.8,2,2v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2h-9c-2.2,0-4,1.8-4,4v10c0-1.2 0.8-2,2-2h6s0,0,0,0c1,0,2,0.8,2,2,0,1.2-0.8,2-2,2h-6s0,0,0,0c-1,0-2-0.8-2-2v10c0,2.2 1.8,4,4,4h9c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2h9c2.2,0,4-1.8,4-4v-10c0,1.2-0.8,2-2,2h-6s0,0,0,0c-1,0-2-0.8-2-2,0-1.2 0.8-2,2-2h6s0,0,0,0c1,0,2,0.8,2,2v-10c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   <path d="M13,29c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M31,12V4h-14v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M31,36v7c0,0.6-0.4 1-1 1h-12c-0.6,0-1-0.4-1-1v-7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M7,20v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M41,20v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="13" y="12" width="22" height="24" rx="2"/><path d="M24 12V18"/><path d="M21 12L27 12"/><path d="M24 30V36"/><path d="M21 36L27 36"/><path d="M34.9998 23.9341L29 23.9999"/><path d="M35 21L35 27"/><path d="M19 24L13.0003 24.0659"/><path d="M13 21L13 27"/><path d="M31 12V4H17V12"/><path d="M31 36V43C31 43.5523 30.5523 44 30 44H18C17.4477 44 17 43.5523 17 43V36"/><path d="M7 20V28"/><path d="M41 20V28"/>';
    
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

module.exports = IwatchOne;
