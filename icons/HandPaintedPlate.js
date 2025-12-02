'use strict';

var React = require('react');

function HandPaintedPlate(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M18,10h24c1.2,0,2,0.8,2,2v26c0,1.2-0.8,2-2,2h-24" fill="none" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="4"/>   <path d="M37,16l-12,17" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,8c-2.2,0-4,1.8-4,4v26c0,2.2 1.8,4,4,4h14V8H6ZM11,35c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM11,29c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM13,21c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18 10H42C43.1046 10 44 10.8954 44 12V38C44 39.1046 43.1046 40 42 40H18"/><path d="M4 12C4 10.8954 4.89543 10 6 10H18V40H6C4.89543 40 4 39.1046 4 38V12Z"/><path d="M11 17V21"/><path d="M37 16L25 33"/><rect x="9" y="25" width="4" height="4" rx="2"/><rect x="9" y="31" width="4" height="4" rx="2"/>';
    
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

module.exports = HandPaintedPlate;
