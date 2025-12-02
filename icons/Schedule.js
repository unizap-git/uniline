'use strict';

var React = require('react');

function Schedule(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M14,6v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M42,8H6c-2.2,0-4,1.8-4,4v26c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V12c0-2.2-1.8-4-4-4ZM14,21h11c1.2,0,2,0.8,2,2s-0.8,2-2,2h-11c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM34,33H14c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M34,6v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="10" width="40" height="30" rx="2"/><path d="M14 6V14"/><path d="M25 23L14 23"/><path d="M34 31L14 31"/><path d="M34 6V14"/>';
    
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

module.exports = Schedule;
