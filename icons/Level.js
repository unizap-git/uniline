'use strict';

var React = require('react');

function Level(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.8,17.6l-5.6-12.4c-0.4-0.8-1-1.2-1.8-1.2H9.6c-0.8,0-1.4 0.4-1.8 1.2l-5.6,12.4c-0.4 0.8-0.2 1.6 0.2,2.2l20,23.6c0.4 0.4 1 0.8 1.6 0.8s1.2-0.2 1.6-0.8l20-23.6c0.6-0.6 0.6-1.4 0.2-2.2ZM33.4,19.4l-8,9c-0.4 0.4-1 0.6-1.4 0.6s-1.2-0.2-1.4-0.6l-8-9c-0.8-0.8-0.6-2,0-2.8 0.8-0.8,2-0.6,2.8,0l6.6,7.4,6.6-7.4c0.8-0.8,2-1,2.8,0,0.8 0.8 1,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 42L4 18.5L9.69488 6L38.3051 6L44 18.5L24 42Z"/><path d="M32 18L24 27L16 18"/>';
    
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

module.exports = Level;
