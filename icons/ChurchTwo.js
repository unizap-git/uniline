'use strict';

var React = require('react');

function ChurchTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M7,8l3-4,3,4v36h-6V8Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M35,8l3-4,3,4v36h-6V8Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M36.4,22.6l-11-10c-0.8-0.6-2-0.6-2.6,0l-11,10c-0.4 0.4-0.6 1-0.6 1.4v20c0,1.2 0.8,2,2,2h22c1.2,0,2-0.8,2-2v-20c0-0.6-0.2-1.2-0.6-1.4ZM28,31h-2v4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13 24L24 14L35 24V44H13V24Z"/><path d="M7 8L10 4L13 8V44H7V8Z"/><path d="M35 8L38 4L41 8V44H35V8Z"/><path d="M24 25V35"/><path d="M20 29L28 29"/>';
    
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

module.exports = ChurchTwo;
