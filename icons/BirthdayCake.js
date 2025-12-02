'use strict';

var React = require('react');

function BirthdayCake(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M44,38h-2v-14c0-1.2-0.8-2-2-2H8c-1.2,0-2,0.8-2,2v14h-2c-1.2,0-2,0.8-2,2s0.8,2,2,2h40c1.2,0,2-0.8,2-2s-0.8-2-2-2ZM38,38H10v-12h28v12Z" fill="__FILL_COLOR__"/>   <g>     <path d="M11.2,30.2c0.6-0.2 1.2-0.2 1.8,0l3.2 1.6,3.2-1.6c0.6-0.2 1.2-0.2 1.8,0l3.2 1.6,3.2-1.6c0.6-0.2 1.2-0.2 1.8,0l3.2 1.6,3.2-1.6c0.6-0.2 1.2-0.2 1.8,0l3.2 1.6v-7.8H8v7.8l3.2-1.6Z" fill="__FILL_COLOR__"/>     <path d="M40,36c-0.4,0-0.6,0-0.8-0.2l-3.2-1.6-3.2 1.6c-0.6 0.2-1.2 0.2-1.8,0l-3.2-1.6-3.2 1.6c-0.6 0.2-1.2 0.2-1.8,0l-3.2-1.6-3.2 1.6c-0.6 0.2-1.2 0.2-1.8,0l-3.2-1.6-3.2 1.6c-0.2,0-0.6,0-0.8,0v4h32v-4s0,0,0,0Z" fill="__FILL_COLOR__"/>   </g>   <path d="M32,24v-9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,24v-9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M16,24v-9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,10v-2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,10v-2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M16,10v-2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M8,42c-1.2,0-2-0.8-2-2v-16c0-1.2 0.8-2,2-2s2,0.8,2,2v16c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M40,42c-1.2,0-2-0.8-2-2v-16c0-1.2 0.8-2,2-2s2,0.8,2,2v16c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 40H40V24H8V40Z"/><path d="M40 40H8M40 40H4H8M40 40H44M40 40V24H8V40"/><path d="M40 34L36 32L32 34L28 32L24 34L20 32L16 34L12 32L8 34"/><path d="M32 24V15"/><path d="M24 24V15"/><path d="M16 24V15"/><path d="M32 10V8"/><path d="M24 10V8"/><path d="M16 10V8"/><path d="M8 24V40"/><path d="M40 24V40"/>';
    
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

module.exports = BirthdayCake;
