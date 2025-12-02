'use strict';

var React = require('react');

function BadgeTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16,44l8-4,8,4v-19c-2.2,2-5,3-8,3s-5.8-1.2-8-3v19Z" fill="__FILL_COLOR__"/>   <path d="M24,2c-7.8,0-14,6.2-14,14s1.8,7.8,4.6,10.4c2.6,2.2,5.8,3.6,9.4,3.6s6.8-1.2,9.4-3.6c3-2.6,4.6-6.4,4.6-10.4,0-7.8-6.2-14-14-14ZM26,23h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2v-5c-0.8,0-1.4-0.4-1.8-1.2-0.4-1,0-2.2 0.8-2.6l2-1c0.6-0.4 1.4-0.2,2,0,0.6 0.4 1 1 1 1.8v8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16 43.9999L24 39.9999L32 43.9999V24.9443C29.877 26.8445 27.0734 27.9999 24 27.9999C20.9266 27.9999 18.123 26.8445 16 24.9443V43.9999Z"/><path d="M36 16C36 19.554 34.455 22.7471 32 24.9444C29.877 26.8446 27.0734 28 24 28C20.9266 28 18.123 26.8446 16 24.9444C13.545 22.7471 12 19.554 12 16C12 9.37258 17.3726 4 24 4C30.6274 4 36 9.37258 36 16Z"/><path d="M24 21V11L22 12M24 21H26M24 21H22"/>';
    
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

module.exports = BadgeTwo;
