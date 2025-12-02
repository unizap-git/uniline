'use strict';

var React = require('react');

function CpuChip(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,15H15v18h18V15Z" fill="__FILL_COLOR__"/>   <path d="M16.4,4.4c0.8,0,1.6 0.6 1.6 1.6v1.6h4.4v-1.6c0-0.8 0.6-1.6 1.6-1.6s1.6 0.6 1.6 1.6v1.6h4.4v-1.6c0-0.8 0.6-1.6 1.6-1.6s1.6 0.6 1.6 1.6v1.6h1.6c3.4,0,6,2.6,6,6v1.6h1.6c0.8,0,1.6 0.6 1.6 1.6s-0.6 1.6-1.6 1.6h-1.6v4.4h1.6c0.8,0,1.6 0.6 1.6 1.6s-0.6 1.6-1.6 1.6h-1.6v4.4h1.6c0.8,0,1.6 0.6 1.6 1.6s-0.6 1.6-1.6 1.6h-1.6v1.6c0,3.4-2.6,6-6,6h-1.6v1.6c0,0.8-0.6 1.6-1.6 1.6s-1.6-0.6-1.6-1.6v-1.6h-4.4v1.6c0,0.8-0.6 1.6-1.6 1.6s-1.6-0.6-1.6-1.6v-1.6h-4.4v1.6c0,0.8-0.6 1.6-1.6 1.6s-1.6-0.6-1.6-1.6v-1.6h-1.6c-3.4,0-6-2.6-6-6v-1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6s0.6-1.6 1.6-1.6h1.6v-4.4h-1.6c-0.8,0-1.6-0.6-1.6-1.6s0.6-1.6 1.6-1.6h1.6v-4.4h-1.6c-0.8,0-1.6-0.6-1.6-1.6s0.6-1.6 1.6-1.6h1.6v-1.6c0-3.4,2.6-6,6-6h1.6v-1.6c0-0.8 0.6-1.6 1.6-1.6ZM12,13.6c0-0.8 0.6-1.6 1.6-1.6h21c0.8,0,1.6 0.6 1.6 1.6v21c0,0.8-0.6 1.6-1.6 1.6H13.6c-0.8,0-1.6-0.6-1.6-1.6V13.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16.5,5.9v3M8.9,16.5h-3M42.1,16.5h-3M8.9,24h-3M42.1,24h-3M8.9,31.5h-3M42.1,31.5h-3M16.5,39.1v3M24,5.9v3M24,39.1v3M31.5,5.9v3M31.5,39.1v3M13.4,39.1h21.1c2.5,0,4.5-2,4.5-4.5V13.4c0-2.5-2-4.5-4.5-4.5H13.4c-2.5,0-4.5,2-4.5,4.5v21.1c0,2.5,2,4.5,4.5,4.5ZM14.9,14.9h18.1v18.1H14.9V14.9Z"/>';
    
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

module.exports = CpuChip;
