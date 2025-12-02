'use strict';

var React = require('react');

function HighSpeedRail(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M9,20v10c0,4.4,3.6,8,8,8h14c4.4,0,8-3.6,8-8v-10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,38v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M14,38v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M20,44h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M20.4,32c0,0.8-0.6 1.6-1.6 1.6s-1.6-0.6-1.6-1.6 0.6-1.6 1.6-1.6 1.6 0.6 1.6 1.6Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="1"/>   <path d="M30.4,32c0,0.8-0.6 1.6-1.6 1.6s-1.6-0.6-1.6-1.6 0.6-1.6 1.6-1.6 1.6 0.6 1.6 1.6Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="1"/>   <path d="M24,2C13.6,2,7,12,7,16.4v3.6c0,1.2 0.8,2,2,2h30c1.2,0,2-0.8,2-2v-3.6c0-4.2-6.6-14.4-17-14.4ZM26,13h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9 20V30C9 34.4183 12.5817 38 17 38H31C35.4183 38 39 34.4183 39 30V20"/><path d="M34 38V42"/><path d="M14 38V42"/><path d="M20 44L28 44"/><path d="M9 16.3609C9 13 15 4 24 4C33 4 39 13 39 16.3609C39 19.7218 39 20 39 20H9C9 20 9 19.7218 9 16.3609Z"/><path d="M20.5 32C20.5 32.8284 19.8284 33.5 19 33.5C18.1716 33.5 17.5 32.8284 17.5 32C17.5 31.1716 18.1716 30.5 19 30.5C19.8284 30.5 20.5 31.1716 20.5 32Z"/><path d="M30.5 32C30.5 32.8284 29.8284 33.5 29 33.5C28.1716 33.5 27.5 32.8284 27.5 32C27.5 31.1716 28.1716 30.5 29 30.5C29.8284 30.5 30.5 31.1716 30.5 32Z"/><path d="M22 11L26 11"/>';
    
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

module.exports = HighSpeedRail;
