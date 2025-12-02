'use strict';

var React = require('react');

function MedicationTime(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M29,3h-2c1.2,0,2,0.8,2,2v8c0,1.2-0.8,2-2,2s-2-0.8-2-2V5c0-1.2 0.8-2,2-2h-6c1.2,0,2,0.8,2,2v8c0,1.2-0.8,2-2,2s-2-0.8-2-2V5c0-1.2 0.8-2,2-2h-6c1.2,0,2,0.8,2,2v8c0,1.2-0.8,2-2,2s-2-0.8-2-2V5c0-1.2 0.8-2,2-2h-2c-3.4,0-6,2.6-6,6v2c0,3.4,2.6,6,6,6h16c3.4,0,6-2.6,6-6v-2c0-3.4-2.6-6-6-6Z" fill="__FILL_COLOR__"/>   <path d="M27,40H8c-1.2,0-2-0.8-2-2v-21c0-1.2 0.8-2,2-2h26c1.2,0,2,0.8,2,2v9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,32v4h4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <circle cx="35" cy="35" r="9" fill="none" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="4"/>   <path d="M29,7H13c-1.2,0-2-0.8-2-2s0.8-2,2-2h16c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M13,15h16" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="9" y="5" width="24" height="10" rx="4"/><path d="M21 5V13"/><path d="M15 5V13"/><path d="M27 5V13"/><path d="M27 40H8C6.89543 40 6 39.1046 6 38V17C6 15.8954 6.89543 15 8 15H34C35.1046 15 36 15.8954 36 17V26"/><path d="M34 32V36H38"/><circle cx="35" cy="35" r="9"/><path d="M13 5L29 5"/><path d="M13 15L29 15"/>';
    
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

module.exports = MedicationTime;
