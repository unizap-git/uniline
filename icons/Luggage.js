'use strict';

var React = require('react');

function Luggage(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M15,40v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M33,40v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M38,12H10c-2.2,0-4,1.8-4,4v22c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4v-22c0-2.2-1.8-4-4-4ZM22,31c0,1.2-0.8,2-2,2s-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8ZM30,31c0,1.2-0.8,2-2,2s-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8Z" fill="__FILL_COLOR__"/>   <path d="M19,4h10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,4v10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="8" y="14" width="32" height="26" rx="2"/><path d="M20 23L20 31"/><path d="M15 40V44"/><path d="M33 40V44"/><path d="M28 23V31"/><path d="M19 4H29"/><path d="M24 4L24 14"/>';
    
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

module.exports = Luggage;
