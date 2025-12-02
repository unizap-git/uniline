'use strict';

var React = require('react');

function MapDraw(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M31,4s0,0,0.2,0c0,0,0,0-0.2,0Z" fill="__FILL_COLOR__"/>     <path d="M44.8,10.2l-13-6s0,0,0,0c0.8 0.4 1.2 1 1.2 1.8v30c0,1.2-0.8,2-2,2s-2-0.8-2-2V6c0-0.8 0.6-1.6 1.2-1.8,0,0,0,0,0,0l-13.2,5.6L4.8,4.2c-0.6-0.2-1.4-0.2-2,0-0.6 0.4-1 1-1 1.6v30c0,0.8 0.4 1.4 1.2 1.8l13,6s0,0,0,0c-0.8-0.4-1.2-1-1.2-1.8V12c0-1.2 0.8-2,2-2s2,0.8,2,2v30c0,0.8-0.6 1.6-1.2 1.8,0,0,0,0,0,0l13.2-5.6,12.2,5.6c0.2,0,0.6,0,0.8,0s0.8,0,1-0.4c0.6-0.4 1-1 1-1.6V12c0-0.8-0.4-1.4-1.2-1.8Z" fill="__FILL_COLOR__"/>     <path d="M17,44s0,0-0.2,0c0,0,0,0,0.2,0Z" fill="__FILL_COLOR__"/>   </g>   <path d="M17,14c-0.2,0-0.6,0-0.8,0l-6.4-3c-1-0.4-1.4-1.6-1-2.6 0.4-1 1.6-1.4,2.6-1l5.6,2.6,13.2-5.6c0.6-0.2 1.2-0.2 1.6,0l6.4,3c1 0.4 1.4 1.6 1,2.6-0.4 1-1.6 1.4-2.6 1l-5.6-2.6-13.2,5.6c-0.2,0-0.6,0-0.8,0Z" fill="__FILL_COLOR__"/>   <path d="M17,44c-0.2,0-0.6,0-0.8,0l-6.4-3c-1-0.4-1.4-1.6-1-2.6 0.4-1 1.6-1.4,2.6-1l5.6,2.6,13.2-5.6c0.6-0.2 1.2-0.2 1.6,0l6.4,3c1 0.4 1.4 1.6 1,2.6-0.4 1-1.6 1.4-2.6 1l-5.6-2.6-13.2,5.6c-0.2,0-0.6,0-0.8,0Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17 12L4 6V36L17 42L31 36L44 42V12L31 6L17 12Z"/><path d="M31 6V36"/><path d="M17 12V42"/><path d="M10.5 9L17 12L31 6L37.5 9"/><path d="M10.5 39L17 42L31 36L37.5 39"/>';
    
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

module.exports = MapDraw;
