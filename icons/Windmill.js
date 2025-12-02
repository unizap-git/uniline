'use strict';

var React = require('react');

function Windmill(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M24 23.9917L23.9707 13.9958L23.9415 4L12 14V24L24 23.9917Z" fill="__FILL_COLOR__"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24.0083 24L34.0042 23.9707L44 23.9415L34 12L24 12L24.0083 24Z" fill="__FILL_COLOR__"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24 24.0083L24.0293 34.0042L24.0585 44L36 34V24L24 24.0083Z" fill="__FILL_COLOR__"/><path fill-rule="evenodd" clip-rule="evenodd" d="M23.9917 24L13.9958 24.0293L4 24.0585L14 36L24 36L23.9917 24Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M24 23.9917L23.9707 13.9958L23.9415 4L12 14V24L24 23.9917Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24.0083 24L34.0042 23.9707L44 23.9415L34 12L24 12L24.0083 24Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24 24.0083L24.0293 34.0042L24.0585 44L36 34V24L24 24.0083Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M23.9917 24L13.9958 24.0293L4 24.0585L14 36L24 36L23.9917 24Z"/>';
    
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

module.exports = Windmill;
