'use strict';

var React = require('react');

function GobletCracking(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,44H13" fill="none"/>   <path d="M23,28v16" fill="none"/>   <path d="M32.6,2.8c-0.4-0.6-1-0.8-1.6-0.8H15c-0.6,0-1.2 0.4-1.6 0.8,0,0.2-4.4,6.2-4.4,13.2s6.2,14,14,14,14-6.2,14-14-4.2-13-4.4-13.2ZM26.8,11.6l-2,6c-0.2 0.8-1 1.4-1.8 1.4s-0.4,0-0.6,0c-1-0.4-1.6-1.4-1.2-2.6l1.4-4-2-0.4c-0.6,0-1-0.4-1.2-1-0.2-0.4-0.4-1,0-1.6l2-6c0.4-1 1.4-1.6,2.6-1.2 1 0.4 1.6 1.4 1.2,2.6l-1.4,4,2,0.4c0.6,0,1 0.4 1.2 1 0.2 0.4 0.4 1,0,1.6Z" fill="__FILL_COLOR__"/>   <path d="M31,6H15c-1.2,0-2-0.8-2-2s0.8-2,2-2h16c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33 44H23H13"/><path d="M23 28V44"/><path d="M35 16C35 22.5 29.6274 28 23 28C16.3726 28 11 22.6274 11 16C11 9.5 15 4 15 4H31C31 4 35 9.5 35 16Z"/><path d="M23 4L21 10L25 11L23 17"/><path d="M15 4H31"/>';
    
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

module.exports = GobletCracking;
