'use strict';

var React = require('react');

function MapDistance(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17,23c0-0.6-0.4-1-1-1s-1 0.4-1 1c0,0,0,0.6 1,2.2 1-1.6 1-2.2 1-2.2Z" fill="__FILL_COLOR__"/>   <path d="M39.4,4H8.8c-2.6,0-4.8,2.2-4.8,4.8v30.6c0,2.6,2.2,4.6,4.8,4.6h30.6c2.6,0,4.6-2.2,4.6-4.6V8.8c0-2.6-2.2-4.8-4.6-4.8ZM32,11c2.8,0,5,2.2,5,5s-0.4,2.8-3.4,7.2c-0.4 0.6-1 0.8-1.6 0.8s-1.2-0.4-1.6-0.8c-3-4.4-3.4-6-3.4-7.2,0-2.8,2.2-5,5-5ZM16,18c2.8,0,5,2.2,5,5s-0.4,2.8-3.4,7.2c-0.4 0.6-1 0.8-1.6 0.8s-1.2-0.4-1.6-0.8c-3-4.4-3.4-6-3.4-7.2,0-2.8,2.2-5,5-5ZM21.8,34.8l-7,3c-0.2,0-0.6,0-0.8,0-0.8,0-1.6-0.4-1.8-1.2-0.4-1,0-2.2 1-2.6l7-3c1-0.4,2.2,0,2.6 1 0.4 1,0,2.2-1,2.6ZM36.8,28.8l-7,3c-0.2,0-0.6,0-0.8,0-0.8,0-1.6-0.4-1.8-1.2-0.4-1,0-2.2 1-2.6l7-3c1-0.4,2.2,0,2.6 1 0.4 1,0,2.2-1,2.6Z" fill="__FILL_COLOR__"/>   <path d="M33,16c0-0.6-0.4-1-1-1s-1 0.4-1 1c0,0,0,0.6 1,2.2 1-1.6 1-2.2 1-2.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39.3 6H8.7C7.20883 6 6 7.20883 6 8.7V39.3C6 40.7912 7.20883 42 8.7 42H39.3C40.7912 42 42 40.7912 42 39.3V8.7C42 7.20883 40.7912 6 39.3 6Z"/><path d="M36 27L29 30"/><path d="M21 33L14 36"/><path d="M16 29C18 26.1046 19 24.1046 19 23C19 21.3431 17.6569 20 16 20C14.3431 20 13 21.3431 13 23C13 24.1046 14 26.1046 16 29Z"/><path d="M32 22C34 19.1046 35 17.1046 35 16C35 14.3431 33.6569 13 32 13C30.3431 13 29 14.3431 29 16C29 17.1046 30 19.1046 32 22Z"/>';
    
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

module.exports = MapDistance;
