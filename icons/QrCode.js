'use strict';

var React = require('react');

function QrCode(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6,9.8c0-2,1.6-3.8,3.8-3.8h9c2,0,3.8 1.6,3.8,3.8v9c0,2-1.6,3.8-3.8,3.8h-9c-2,0-3.8-1.6-3.8-3.8h0v-9ZM9.8,9c-0.4,0-0.8 0.4-0.8 0.8v9c0,0.4 0.4 0.8 0.8 0.8h9c0.4,0,0.8-0.4 0.8-0.8v-9c0-0.4-0.4-0.8-0.8-0.8h-9ZM25.6,9.8c0-2,1.6-3.8,3.8-3.8h9c2,0,3.8 1.6,3.8,3.8v9c0,2-1.6,3.8-3.8,3.8h-9c-2,0-3.8-1.6-3.8-3.8h0v-9ZM29.2,9c-0.4,0-0.8 0.4-0.8 0.8v9c0,0.4 0.4 0.8 0.8 0.8h9c0.4,0,0.8-0.4 0.8-0.8v-9c0-0.4-0.4-0.8-0.8-0.8h-9ZM12,13.6c0-0.8 0.6-1.6 1.6-1.6h1.6c0.8,0,1.6 0.6 1.6 1.6v1.6c0,0.8-0.6 1.6-1.6 1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6v-1.6ZM31.6,13.6c0-0.8 0.6-1.6 1.6-1.6h1.6c0.8,0,1.6 0.6 1.6 1.6v1.6c0,0.8-0.6 1.6-1.6 1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6v-1.6ZM6,29.2c0-2,1.6-3.8,3.8-3.8h9c2,0,3.8 1.6,3.8,3.8v9c0,2-1.6,3.8-3.8,3.8h-9c-2,0-3.8-1.6-3.8-3.8h0v-9ZM9.8,28.4c-0.4,0-0.8 0.4-0.8 0.8h0v9c0,0.4 0.4 0.8 0.8 0.8h9c0.4,0,0.8-0.4 0.8-0.8v-9c0-0.4-0.4-0.8-0.8-0.8h-9ZM25.6,27c0-0.8 0.6-1.6 1.6-1.6h1.6c0.8,0,1.6 0.6 1.6 1.6v1.6c0,0.8-0.6 1.6-1.6 1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6v-1.6ZM37.6,27c0-0.8 0.6-1.6 1.6-1.6h1.6c0.8,0,1.6 0.6 1.6 1.6v1.6c0,0.8-0.6 1.6-1.6 1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6v-1.6ZM12,33c0-0.8 0.6-1.6 1.6-1.6h1.6c0.8,0,1.6 0.6 1.6 1.6v1.6c0,0.8-0.6 1.6-1.6 1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6v-1.6ZM31.6,33c0-0.8 0.6-1.6 1.6-1.6h1.6c0.8,0,1.6 0.6 1.6 1.6v1.6c0,0.8-0.6 1.6-1.6 1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6v-1.6ZM25.6,39c0-0.8 0.6-1.6 1.6-1.6h1.6c0.8,0,1.6 0.6 1.6 1.6v1.6c0,0.8-0.6 1.6-1.6 1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6v-1.6ZM37.6,39c0-0.8 0.6-1.6 1.6-1.6h1.6c0.8,0,1.6 0.6 1.6 1.6v1.6c0,0.8-0.6 1.6-1.6 1.6h-1.6c-0.8,0-1.6-0.6-1.6-1.6v-1.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5.9,5.9h13.6v13.6H5.9V5.9ZM28.5,28.5h13.6v13.6h-13.6v-13.6ZM28.5,5.9h13.6v13.6h-13.6V5.9ZM19.5,28.5h0s0,0,0,0h0ZM19.5,37.6h0s0,0,0,0h0ZM12.7,42.1h0s0,0,0,0h0ZM12.7,33h0s0,0,0,0h0ZM5.9,37.6h0s0,0,0,0h0ZM5.9,28.5h0s0,0,0,0h0Z"/>   <path d="M12.7,12.7h0s0,0,0,0h0ZM35.3,35.3h0s0,0,0,0h0Z"/>';
    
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

module.exports = QrCode;
