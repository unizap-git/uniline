'use strict';

var React = require('react');

function Ppt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M4,8h40" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M40,6H8c-1.2,0-2,0.8-2,2v26c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2V8c0-1.2-0.8-2-2-2ZM28.4,22.4l-5,5c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l3.6-3.6-3.6-3.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l5,5c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M16,42l8-8,8,8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 8H44"/><path fill-rule="evenodd" clip-rule="evenodd" d="M8 8H40V34H8V8Z"/><path d="M22 16L27 21L22 26"/><path d="M16 42L24 34L32 42"/>';
    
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

module.exports = Ppt;
