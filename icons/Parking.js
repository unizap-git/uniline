'use strict';

var React = require('react');

function Parking(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M27,16h-4v4h4c1.2,0,2-0.8,2-2s-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   <path d="M24,2C14,2,6,9.6,6,19c0,13.8,16.2,26,16.8,26.6 0.4 0.2 0.8 0.4 1.2 0.4s0.8,0,1.2-0.4c0.6-0.6,16.8-12.8,16.8-26.6S34,2,24,2ZM27,24h-4v6c0,1.2-0.8,2-2,2s-2-0.8-2-2V14c0-1.2 0.8-2,2-2h6c3.4,0,6,2.6,6,6s-2.6,6-6,6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C24 44 40 32 40 19C40 10.7157 32.8366 4 24 4C15.1634 4 8 10.7157 8 19C8 32 24 44 24 44Z"/><path d="M21 14V30"/><path d="M21 14H27C29.2091 14 31 15.7909 31 18C31 20.2091 29.2091 22 27 22H21V14Z"/>';
    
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

module.exports = Parking;
