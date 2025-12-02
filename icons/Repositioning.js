'use strict';

var React = require('react');

function Repositioning(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M31.8,14.2c-2-2-4.8-3.2-7.8-3.2s-5.6 1.2-7.8,3.2c-2,2-3.2,4.8-3.2,7.8,0,8,9.4,14.4,9.8,14.6 0.4 0.2 0.8 0.4 1.2 0.4s0.8,0,1.2-0.4c0.4-0.2,9.8-6.6,9.8-14.6s-1.2-5.8-3.2-7.8ZM24,27c-2.8,0-5-2.2-5-5s2.2-5,5-5,5,2.2,5,5-2.2,5-5,5Z" fill="__FILL_COLOR__"/>   <path d="M9,14s7.6-11.6,20.4-7c13,4.6,12.4,17.6,12.4,17.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M42,8v16" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M39,34s-6,11-19.6,7.6S6,24,6,24" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,24v16" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33 22C33 29 24 35 24 35C24 35 15 29 15 22C15 19.6131 15.9482 17.3239 17.636 15.636C19.3239 13.9482 21.6131 13 24 13C26.3869 13 28.6761 13.9482 30.364 15.636C32.0518 17.3239 33 19.6131 33 22Z"/><path d="M24 25C25.6569 25 27 23.6569 27 22C27 20.3431 25.6569 19 24 19C22.3431 19 21 20.3431 21 22C21 23.6569 22.3431 25 24 25Z"/><path d="M9 13.9999C9 13.9999 16.5 2.49984 29.5 6.99986C42.5 11.4999 42 24.4999 42 24.4999"/><path d="M42 8V24"/><path d="M39 34C39 34 33 45 19.5 41.5C6 38 6 24 6 24"/><path d="M6 24L6 40"/>';
    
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

module.exports = Repositioning;
