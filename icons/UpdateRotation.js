'use strict';

var React = require('react');

function UpdateRotation(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM35.4,27.6c-1.6,5-6.2,8.4-11.4,8.4s-5.4-1-7.6-2.6c0,1-1 1.6-2,1.6s-2-0.8-2-2v-6c0-1 0.8-1.8 1.6-2,1,0,2,0.4,2.2 1.4 1,3.4,4.2,5.6,7.6,5.6s6.6-2.2,7.6-5.6c0.4-1 1.4-1.6,2.6-1.4 1 0.4 1.6 1.4 1.4,2.6ZM35.6,21c0,1-0.8 1.8-1.6,2-1,0-2-0.4-2.2-1.4-1-3.4-4.2-5.6-7.6-5.6s-6.6,2.2-7.6,5.6c-0.2 0.8-1 1.4-2,1.4s-0.4,0-0.6,0c-1-0.4-1.6-1.4-1.4-2.6 1.6-5,6.2-8.4,11.4-8.4s5.4 1,7.6,2.6c0-1 1-1.6,2-1.6s2,0.8,2,2v6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M33.5424 27C32.2681 31.0571 28.4778 34 24.0002 34C19.5226 34 15.7323 31.0571 14.458 27V33"/><path d="M33.5424 15V21C32.2681 16.9429 28.4778 14 24.0002 14C19.5226 14 15.7323 16.9429 14.458 21"/>';
    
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

module.exports = UpdateRotation;
