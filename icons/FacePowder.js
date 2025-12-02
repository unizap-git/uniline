'use strict';

var React = require('react');

function FacePowder(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M24,2C14,2,6,7.2,6,14s8,12,18,12,18-5.2,18-12S34,2,24,2ZM18,15c-0.6,0-1.4-0.4-1.8-1-0.6-1-0.2-2.2 0.6-2.8l5-3c1-0.6,2.2-0.2,2.8 0.6s0.2,2.2-0.6,2.8l-5,3c-0.4,0-0.6 0.2-1 0.2ZM31,15.8l-5,3c-0.4,0-0.6 0.2-1 0.2-0.6,0-1.4-0.4-1.8-1-0.6-1-0.2-2.2 0.6-2.8l5-3c1-0.6,2.2-0.2,2.8 0.6 0.6 1 0.2,2.2-0.6,2.8Z" fill="__FILL_COLOR__"/>   <path d="M40,38c0,3.4-7.2,6-16,6s-16-2.6-16-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M40,38v-8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M8,38v-8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,22c-9,0-18,2.8-18,8s9,8,18,8,18-2.8,18-8-9-8-18-8ZM24,32c-3.8,0-7-0.8-7-2s3.2-2,7-2,7 0.8,7,2-3.2,2-7,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<ellipse cx="24" cy="30" rx="16" ry="6"/><ellipse cx="24" cy="14" rx="16" ry="10"/><path d="M23 10L18 13"/><path d="M30 14L25 17"/><path d="M40 38C40 41.3137 32.8366 44 24 44C15.1634 44 8 41.3137 8 38"/><path d="M40 38V30"/><path d="M8 38V30"/><ellipse cx="24" cy="30" rx="7" ry="2"/>';
    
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

module.exports = FacePowder;
