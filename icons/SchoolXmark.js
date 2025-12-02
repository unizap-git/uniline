'use strict';

var React = require('react');

function SchoolXmark(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30.6,31.4c0.8-0.8,2-0.8,2.8,0l2.2,2.2,2.2-2.2c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-2.2,2.2,2.2,2.2c0.8 0.8 0.8,2,0,2.8-0.8 0.8-2,0.8-2.8,0l-2.2-2.2-2.2,2.2c-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8l2.2-2.2-2.2-2.2c-0.8-0.8-0.8-2,0-2.8Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M22.8,6.4c0.6-0.4 1.6-0.4,2.2,0l12,8c1 0.6 1.2 1.8 0.6,2.8-0.4 0.6-1 0.8-1.6 0.8-0.4,0-0.8,0-1-0.2,0,0,0,0,0,0l-2.8-2v12c-1.2,0-2.6 0.4-3.6 1.4-2,2-2,5.2,0,7-1.6 1.6-1.8,3.8-1,5.6h-11.4V15.8l-2.8,2c-1 0.6-2.2 0.4-2.8-0.6-0.6-1-0.4-2.2 0.6-2.8,0,0,12-8,12-8ZM22,22c-1.2,0-2,0.8-2,2s0.8,2,2,2h4c1.2,0,2-0.8,2-2s-0.8-2-2-2h-4ZM20,18c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M42,28.8v-4.4c0-0.8-0.6-1.6-1.4-2l-4.6-1.2v7.8c1.8-1.4,4.2-1.4,6,0ZM36,33l1.6-1.6c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8l-2.2,2.2,2.2,2.2c0.8 0.8 0.8,2,0,2.8-0.8 0.8-2,0.8-2.8,0l-1.6-1.6v-6.6ZM32,30.8c-0.6,0-1 0.2-1.4 0.6-0.8 0.8-0.8,2,0,2.8l1.4 1.4v-4.8ZM32,37v4.8c-0.6,0-1-0.2-1.4-0.6-0.8-0.8-0.8-2,0-2.8,0,0,1.4-1.4 1.4-1.4ZM12,21l-4.6 1.2c-0.8 0.2-1.4 1-1.4,2v15.8c0,1.2 0.8,2,2,2h4v-21Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15.1,42v-20.2l-9,2.5v17.7h9ZM15.1,42V12M15.1,42h9M33.1,21.8v-9.7M33.1,21.8l9,2.5v2M33.1,21.8v4.5M37.6,15l-13.5-9-13.5,9M21.8,17.2h4.5M21.8,24h4.5M33.1,33.9l4,4M37.1,37.9l4,4M37.1,37.9l-4,4M37.1,37.9l4-4"/>';
    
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

module.exports = SchoolXmark;
