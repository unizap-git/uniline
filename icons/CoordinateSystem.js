'use strict';

var React = require('react');

function CoordinateSystem(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M11,18.2l13,7.4,13-7.4c0.6-0.4 1.6-0.4,2.2,0,0,0,0,0,0,0l-13-7.4v-4.8c0-1.2-0.8-2-2-2s-2,0.8-2,2v4.8l-13,7.4s0,0,0,0c0.6-0.4 1.4-0.4,2.2,0Z" fill="__FILL_COLOR__"/>     <path d="M8.8,18.4c0,0-0.4 0.4-0.4 0.6,0-0.2 0.2-0.4 0.4-0.6Z" fill="__FILL_COLOR__"/>     <path d="M39.8,19c0,0.2,0,0.4 0.2 0.6,0-0.2,0-0.4-0.2-0.6Z" fill="__FILL_COLOR__"/>     <path d="M39.8,19c0-0.2-0.2-0.4-0.4-0.6,0,0,0.4 0.4 0.4 0.6Z" fill="__FILL_COLOR__"/>     <path d="M22,44v-14.8l-13-7.4c-0.6-0.4-1-1.2-1-1.8,0,0,0,0,0,0v14.8l-4.8,2.4c-1 0.4-1.4 1.6-0.8,2.6s1 1.2 1.8 1.2 0.6,0,0.8-0.2l5-2.6,13,7.4s0,0,0,0c-0.6-0.4-1.2-1-1.2-1.8Z" fill="__FILL_COLOR__"/>     <path d="M44.8,37.2l-4.8-2.4v-14.8s0,0,0,0c0,0.8-0.2 1.4-1 1.8l-13,7.4v14.8c0,0.8-0.4 1.4-1.2 1.8,0,0,0,0,0,0l13-7.4,5,2.6c0.2,0,0.6 0.2 0.8 0.2 0.8,0,1.4-0.4 1.8-1.2 0.4-1,0-2.2-0.8-2.6Z" fill="__FILL_COLOR__"/>     <path d="M24,46c0.2,0,0.4,0,0.6,0-0.2,0-0.4,0-0.6,0Z" fill="__FILL_COLOR__"/>     <path d="M8,19.6c0-0.2,0-0.4 0.2-0.6,0,0,0,0.4-0.2 0.6Z" fill="__FILL_COLOR__"/>     <path d="M24,46c-0.2,0-0.4,0-0.6,0,0.2,0,0.4,0,0.6,0Z" fill="__FILL_COLOR__"/>   </g>   <path d="M24,46c-0.4,0-0.6,0-1-0.2l-7-4,2-3.4,6,3.4,6-3.4,2,3.4-7,4c-0.4,0-0.6 0.2-1 0.2ZM40,28h-4v-6.8l-6-3.4,2-3.4,7,4c0.6 0.4 1 1 1 1.8v8ZM12,28h-4v-8c0-0.8 0.4-1.4 1-1.8l7-4,2,3.4-6,3.4v6.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 12L38 20V36L24 44L10 36V20L24 12Z"/><path d="M24 6V12"/><path d="M10 20L24 28L38 20"/><path d="M38 36L44 39"/><path d="M4 39L10 36"/><path d="M24 28V44"/><path d="M31 16L38 20V28M17 16L10 20V28M17 40L24 44L31 40"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: fill ? undefined : 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: fill ? undefined : 'round',
    strokeLinejoin: fill ? undefined : 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = CoordinateSystem;
