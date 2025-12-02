'use strict';

var React = require('react');

function HotPotOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M17,35l-3,9h20l-3-9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M29,18l-1.2-14h-7.8l-1.2,14" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M41,16H7c-1.2,0-2,0.8-2,2,0,12.6,7.2,20,19,20s19-7.4,19-20-0.8-2-2-2ZM18,30s0,0,0,0c-0.4,0-1.8,0-3.2-1.6s-1.6-3-1.6-3.2c0-1.2 0.8-2,1.8-2.2 1,0,2,0.8,2.2 1.8,0,0,0,0.4 0.4 0.8s0.8 0.4 0.8 0.4c1.2,0,2,1 1.8,2.2,0,1-1 1.8-2,1.8Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 36C36 36 41 27.9411 41 18H7C7 27.9411 12 36 24 36Z"/><path d="M17 35L14 44H34L31 35"/><path d="M29 18L27.8889 4L20.1111 4L19 18"/><path d="M15 25C15 25 15.0703 26.0703 16 27C16.9297 27.9297 18 28 18 28"/>';
    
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

module.exports = HotPotOne;
