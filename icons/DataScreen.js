'use strict';

var React = require('react');

function DataScreen(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M24,36v7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M10,43h28" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M41,4H7c-2.8,0-5,2.2-5,5v24c0,2.8,2.2,5,5,5h34c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM10,17c0-2.8,2.2-5,5-5s5,2.2,5,5-2.2,5-5,5-5-2.2-5-5ZM16,30c-0.6,0-1.2-0.2-1.6-0.6-0.8-0.8-0.6-2,0-2.8l16-14c0.8-0.8,2-0.6,2.8,0,0.8 0.8 0.6,2,0,2.8l-16,14c-0.4 0.4-0.8 0.4-1.4 0.4ZM33,30c-2.8,0-5-2.2-5-5s2.2-5,5-5,5,2.2,5,5-2.2,5-5,5Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="6" width="40" height="30" rx="3"/><path d="M24 36V43"/><path d="M32 14L16 28"/><path d="M10 43H38"/><circle cx="15" cy="17" r="3"/><circle cx="33" cy="25" r="3"/>';
    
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

module.exports = DataScreen;
