'use strict';

var React = require('react');

function Universal(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,8c-8.8,0-16,7.2-16,16s7.2,16,16,16,16-7.2,16-16-7.2-16-16-16ZM23.6,27.4c-2.2 0.4-3.8-0.6-4.6-1.2,0,1,0,2.4-1.2,3.6-1 1.2-2.6 1.8-4.2 1.8s-2.4-0.2-3.4-0.8c-1-0.4-1.6-1.6-1-2.6 0.4-1 1.6-1.6,2.6-1 1.2 0.4,2.6 0.6,3,0,0,0,0.2-0.8 0.2-1.2,0-1,0-2.8 1.8-3.8 1.8-1,3.4,0,4.2 0.6 0.8 0.6 1.2 0.8,2,0.6 1.6-0.2,3-3.2,3-4.6s0-0.2-0.4-0.6c-0.6-0.6-1.4-1.4-1.4-3.2,0-2.8 1.6-5,2.6-5.8 0.8-0.6,2.2-0.4,2.8 0.4 0.6 0.8 0.4,2.2-0.4,2.8,0,0-1.2 1-1,2.4,0,0.2,0,0.2 0.4 0.8 0.6 0.6 1.4 1.6 1.4,3.4,0,2.6-2.2,7.8-6.4,8.4ZM34.8,32.6c-1.4-1.2-3.2-1.8-4-2.2,0,0,0,0,0,0,0,0.8-0.4,2-1.2,3s-1 0.8-1.4 1c0,0,0.4 0.4 0.8 0.8h0.4c0.8 1 1,2.2 0.2,3-0.4 0.4-1 0.8-1.6 0.8s-1,0-1.2-0.4h-0.2c-1-1-2.4-2.2-2.4-4.6,0-2.2 1.4-2.8,2.2-3.2 0.2,0,0.4,0,0.4-0.2,0,0,0-0.6,0-0.8,0-0.8 0.4-2.4 1.8-3,2.4-1.2,6.6 1,8.6,2.8 0.8 0.6 1,2,0.2,2.8-0.6 0.8-2,1-2.8 0.2Z" fill="__FILL_COLOR__"/>   <circle cx="24" cy="4" r="2" fill="__FILL_COLOR__"/>   <circle cx="24" cy="44" r="2" fill="__FILL_COLOR__"/>   <circle cx="44" cy="24" r="2" fill="__FILL_COLOR__"/>   <circle cx="38" cy="10" r="2" fill="__FILL_COLOR__"/>   <circle cx="10" cy="38" r="2" fill="__FILL_COLOR__"/>   <circle cx="4" cy="24" r="2" fill="__FILL_COLOR__"/>   <circle cx="10" cy="10" r="2" fill="__FILL_COLOR__"/>   <circle cx="38" cy="38" r="2" fill="__FILL_COLOR__"/>   <path d="M10,24c0,3.8 1.6,7.2,4,9.8" fill="none"/>   <path d="M24,40c-1.2,0-2-0.8-2-2s0.8-2,2-2c6.6,0,12-5.4,12-12s0.8-2,2-2,2,0.8,2,2c0,8.8-7.2,16-16,16Z" fill="__FILL_COLOR__"/>   <path d="M24,10c3.8,0,7.2 1.6,9.8,4" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 38C31.732 38 38 31.732 38 24C38 16.268 31.732 10 24 10C16.268 10 10 16.268 10 24C10 31.732 16.268 38 24 38Z"/><path d="M11 29C12.5089 29.6244 15 30 16.2586 28.5317C17.5171 27.0633 16.395 24.7522 17.7889 23.9682C19.317 23.1086 20.4203 26.0319 23.2912 25.516C26.162 25 28 21 28 19C28 17 26.2854 17 26.162 15.0542C26 12.5 28 11 28 11"/><path d="M27.9995 37C26.9137 36.091 25.9995 35.5 26.0001 34C26.0006 32.5 26.9995 33 27.9995 32C28.9996 31 28.4995 29 29.4999 28.5C30.5004 28 33.6075 29.0558 35.9998 31"/><circle cx="24" cy="4" r="2"/><circle cx="24" cy="44" r="2"/><circle cx="44" cy="24" r="2"/><circle cx="38" cy="10" r="2"/><circle cx="10" cy="38" r="2"/><circle cx="4" cy="24" r="2"/><circle cx="10" cy="10" r="2"/><circle cx="38" cy="38" r="2"/><path d="M10 24C10 27.8146 11.5256 31.2729 14 33.798"/><path d="M24 38C31.732 38 38 31.732 38 24"/><path d="M24 10C27.8146 10 31.2729 11.5256 33.798 14"/>';
    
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

module.exports = Universal;
