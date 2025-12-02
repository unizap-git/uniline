'use strict';

var React = require('react');

function Banknotes(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,15c-2.4,0-4.4,2-4.4,4.4s2,4.4,4.4,4.4,4.4-2,4.4-4.4-2-4.4-4.4-4.4h0Z" fill="__FILL_COLOR__"/>   <path d="M3,9.8c0-2,1.6-3.8,3.8-3.8h34.4c2,0,3.8 1.6,3.8,3.8v19.6c0,2-1.6,3.8-3.8,3.8H6.8c-2,0-3.8-1.6-3.8-3.8h0V9.8ZM16.4,19.6c0-4.2,3.4-7.6,7.6-7.6s7.6,3.4,7.6,7.6-3.4,7.6-7.6,7.6-7.6-3.4-7.6-7.6ZM37.6,18c-0.8,0-1.6 0.6-1.6 1.6h0c0,0.8 0.6 1.6 1.6 1.6h0c0.8,0,1.6-0.6 1.6-1.6h0c0-0.8-0.6-1.6-1.6-1.6h0ZM9,19.6c0-0.8 0.6-1.6 1.6-1.6h0c0.8,0,1.6 0.6 1.6 1.6h0c0,0.8-0.6 1.6-1.6 1.6h0c-0.8,0-1.6-0.6-1.6-1.6h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M4.4,36c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6c10.8,0,21.2 1.4,31.2,4.2,2.4 0.6,4.8-1.2,4.8-3.6v-2c0-0.8-0.6-1.6-1.6-1.6H4.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6,35.9c9.9,0,19.7,1.3,29.2,3.9,1.3.4,2.7-.6,2.7-2v-1.9M8.8,9.6v1.4c0,.8-.6,1.4-1.4,1.4h-1.4M6,12.3v-.7c0-1.1.9-2.1,2.1-2.1h31.2M6,12.3v16.6M39.2,9.6v1.4c0,.8.6,1.4,1.4,1.4h1.4M39.2,9.6h.7c1.1,0,2.1.9,2.1,2.1v18c0,1.1-.9,2.1-2.1,2.1h-.7M42,28.9h-1.4c-.8,0-1.4.6-1.4,1.4v1.4M39.2,31.7H8.8M8.8,31.7h-.7c-1.1,0-2.1-.9-2.1-2.1v-.7M8.8,31.7v-1.4c0-.8-.6-1.4-1.4-1.4h-1.4M29.5,20.6c0,3.1-2.5,5.5-5.5,5.5s-5.5-2.5-5.5-5.5,2.5-5.5,5.5-5.5,5.5,2.5,5.5,5.5ZM35.1,20.6h0s0,0,0,0h0ZM12.9,20.6h0s0,0,0,0h0Z"/>';
    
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

module.exports = Banknotes;
