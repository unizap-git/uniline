'use strict';

var React = require('react');

function GoldMedalTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16,4h16v19c-2.2-2-5-3-8-3s-5.8 1.2-8,3V4Z" fill="__FILL_COLOR__"/>   <path d="M24,46c-7.8,0-14-6.2-14-14s1.4-7.2,4-9.8v-1.2l-7.2-5.4c-0.6-0.4-0.8-1-0.8-1.6V4c0-1.2 0.8-2,2-2h32c1.2,0,2,0.8,2,2v10c0,0.6-0.2 1.2-0.8 1.6l-7.2,5.4v1.2c2.6,2.6,4,6.2,4,9.8,0,7.8-6.2,14-14,14ZM17.4,24.6c-2.2 1.8-3.4,4.6-3.4,7.4,0,5.6,4.4,10,10,10s10-4.4,10-10-1.2-5.6-3.4-7.4c0,0,0,0,0,0-3.6-3.2-9.6-3.2-13.4,0,0,0,0,0,0,0ZM24,18c2,0,4.2 0.4,6,1.4V6h-12v13.4c1.8-0.8,4-1.4,6-1.4ZM34,6v10l4-3v-7h-4ZM10,13l4,3V6h-4v7Z" fill="__FILL_COLOR__"/>   <path d="M32,4h8v10l-8,6" fill="none"/>   <path d="M16,4h-8v10l8,6" fill="none"/>   <path d="M26,39h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2v-5c-0.8,0-1.4-0.4-1.8-1.2s0-2.2 0.8-2.6l2-1c0.6-0.4 1.4-0.2,2,0,0.6 0.4 1 1 1 1.8v8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M36 32C36 28.446 34.455 25.2529 32 23.0556C29.877 21.1554 27.0734 20 24 20C20.9266 20 18.123 21.1554 16 23.0556C13.545 25.2529 12 28.446 12 32C12 38.6274 17.3726 44 24 44C30.6274 44 36 38.6274 36 32Z"/><path d="M16 4H32V20V23.0556C29.877 21.1554 27.0734 20 24 20C20.9266 20 18.123 21.1554 16 23.0556V20V4Z"/><path d="M16 4H32M16 4H8V14L16 20M16 4V20M32 4H40V14L32 20M32 4V20M16 23.0556C18.123 21.1554 20.9266 20 24 20C27.0734 20 29.877 21.1554 32 23.0556M16 23.0556C13.545 25.2529 12 28.446 12 32C12 38.6274 17.3726 44 24 44C30.6274 44 36 38.6274 36 32C36 28.446 34.455 25.2529 32 23.0556M16 23.0556V20M32 23.0556V20"/><path d="M32 4H40V14L32 20"/><path d="M16 4H8V14L16 20"/><path d="M36 32C36 28.446 34.455 25.2529 32 23.0556C29.877 21.1554 27.0734 20 24 20C20.9266 20 18.123 21.1554 16 23.0556C13.545 25.2529 12 28.446 12 32C12 38.6274 17.3726 44 24 44C30.6274 44 36 38.6274 36 32Z"/><path d="M16 4.00009H32V20.0001V23.0557C29.877 21.1555 27.0734 20.0001 24 20.0001C20.9266 20.0001 18.123 21.1555 16 23.0557V20.0001V4.00009Z"/><path d="M24 37V27L22 28M24 37H26M24 37H22"/>';
    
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

module.exports = GoldMedalTwo;
