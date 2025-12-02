'use strict';

var React = require('react');

function Delete(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,8H9c-1.2,0-2,0.8-2,2v34c0,1.2 0.8,2,2,2h30c1.2,0,2-0.8,2-2V10c0-1.2-0.8-2-2-2ZM22,33c0,1.2-0.8,2-2,2s-2-0.8-2-2v-13c0-1.2 0.8-2,2-2s2,0.8,2,2v13ZM30,33c0,1.2-0.8,2-2,2s-2-0.8-2-2v-13c0-1.2 0.8-2,2-2s2,0.8,2,2v13Z" fill="__FILL_COLOR__"/>   <path d="M4,10h40" fill="none"/>   <path d="M16,10l3.2-6h9.4l3.2,6h-16Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9 10V44H39V10H9Z"/><path d="M20 20V33"/><path d="M28 20V33"/><path d="M4 10H44"/><path d="M16 10L19.289 4H28.7771L32 10H16Z"/>';
    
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

module.exports = Delete;
