'use strict';

var React = require('react');

function IronDisable(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16,8h24l2,16" fill="none"/>   <path d="M4,42h40c0.6,0,1.2-0.2 1.6-0.6s0.6-1 0.4-1.6c0,0-2-16-2-16,0-1-1-1.8-2-1.8h-7.2c-1-5.2-5.4-9-10.8-9s-10.6,4.6-11,10.4c-6.4,2.8-11,11.2-11,18.6h2ZM27.4,24.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-0.6-0.6-0.6 0.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l0.6-0.6-0.6-0.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l0.6 0.6 0.6-0.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-0.6 0.6 0.6 0.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 40H44L42 24H20C11.1634 24 4 31.1634 4 40Z"/><path d="M16 8H40L42 24"/><circle cx="24" cy="24" r="9"/><path d="M26 26L24 24L22 22"/><path d="M26 22L24 24L22 26"/>';
    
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

module.exports = IronDisable;
