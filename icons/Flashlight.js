'use strict';

var React = require('react');

function Flashlight(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,2H9c-1.2,0-2,0.8-2,2v2.2c0,6.4,3,12.6,8,16.8v21c0,1.2 0.8,2,2,2h14c1.2,0,2-0.8,2-2v-21c5-4,8-10.2,8-16.8v-2.2c0-1.2-0.8-2-2-2ZM26,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4ZM38,13H10c-1.2,0-2-0.8-2-2s0.8-2,2-2h28c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M17,24c-0.4,0-0.8,0-1.2-0.4C10.2,19.4,7,12.8,7,6v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2c0,5.6,2.6,11,7.2,14.4 0.8 0.6 1,2,0.4,2.8-0.4 0.6-1 0.8-1.6 0.8Z" fill="__FILL_COLOR__"/>   <path d="M31,24c-0.6,0-1.2-0.2-1.6-0.8-0.6-0.8-0.4-2.2 0.4-2.8,4.6-3.4,7.2-8.8,7.2-14.4v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2c0,6.8-3.2,13.4-8.8,17.6-0.4 0.2-0.8 0.4-1.2 0.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17 22.1961C17 22.0726 16.9419 21.9564 16.8431 21.8824C11.9058 18.1793 9 12.3678 9 6.19608L9 4H39V6.19608C39 12.3678 36.0942 18.1793 31.1569 21.8824C31.0581 21.9564 31 22.0726 31 22.1961V44H17V22.1961Z"/><path d="M38 11H10"/><path d="M24 28.0083V32.0083"/><path d="M17 22V22C11.9639 18.2229 9 12.2951 9 6L9 4"/><path d="M39 4V6C39 12.2951 36.0361 18.2229 31 22V22"/>';
    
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

module.exports = Flashlight;
