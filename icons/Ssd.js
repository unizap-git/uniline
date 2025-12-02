'use strict';

var React = require('react');

function Ssd(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M38,38V6c0-1.2-0.8-2-2-2H12c-1.2,0-2,0.8-2,2v32" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M25,14h-2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M25,22h-2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,30h-16c-4.4,0-8,3.6-8,8s3.6,8,8,8h1c-1.2,0-2-0.8-2-2v-5c0-1.2 0.8-2,2-2s2,0.8,2,2v5c0,1.2-0.8,2-2,2h5c-1.2,0-2-0.8-2-2v-5c0-1.2 0.8-2,2-2s2,0.8,2,2v5c0,1.2-0.8,2-2,2h5c-1.2,0-2-0.8-2-2v-5c0-1.2 0.8-2,2-2s2,0.8,2,2v5c0,1.2-0.8,2-2,2h5c4.4,0,8-3.6,8-8s-3.6-8-8-8ZM32,40c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M29,46h-14c-1.2,0-2-0.8-2-2s0.8-2,2-2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M38 38V6C38 4.89543 37.1046 4 36 4H12C10.8954 4 10 4.89543 10 6V38"/><path d="M25 14H23"/><path d="M25 22H23"/><path d="M10 38C10 34.6863 12.6863 32 16 32H32C35.3137 32 38 34.6863 38 38C38 41.3137 35.3137 44 32 44H16C12.6863 44 10 41.3137 10 38Z"/><path d="M17 39V44"/><path d="M22 39V44"/><path d="M27 39V44"/><circle cx="32" cy="38" r="2"/><path d="M29 44H15"/>';
    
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

module.exports = Ssd;
