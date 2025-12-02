'use strict';

var React = require('react');

function Toxins(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M25,2C13.4,2,4,11.4,4,23c1.2,10.2,2.2,10.8,6.2,14.8s2,1.8,3.2,2.6c0,0,0.4 0.2 0.6 0.4v3c0,1.2 0.8,2,2,2h18c1,0,2-0.8,2-2v-3.2c0.2,0,0.4-0.2 0.8-0.4 1.2-0.8,2.2-1.6,3.2-2.6,4-4,6.2-9.2,6.2-14.8C46.2,11.2,36.8 1.8,25.2 1.8h-0.2ZM12,23c0-3.4,2.6-6,6-6s2.6 0.4,3 0.8l2.4,3.8c0.4 0.4 0.6 0.8 0.6 1.4,0,3.4-2.6,6-6,6s-6-2.6-6-6ZM29.4,35.2c-0.8 0.8-2,0.8-2.8,0l-1.6-1.6-1.6 1.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l3-3c0.8-0.8,2-0.8,2.8,0l3,2.8c0.8 0.8 0.8,2,0,2.8h0ZM32.2,29c-3.4,0-6.2-3-6.2-6.4s0,0,0,0c0-1.4 0.8-2.6,2-3.4l2.6-1.6c0.6-0.6 1.2-0.8,2.2-0.4,3 0.6,5.2,3.2,5.2,6.2s-2.6,5.6-5.8,5.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M33.9579 44.0002C33.9579 44.0002 33.9824 40.5294 33.9579 39.7603C34.5074 39.4659 35.0408 39.1454 35.5563 38.8002C36.5925 38.1066 37.5566 37.3137 38.435 36.4353C41.8734 32.9969 44 28.2469 44 23.0002C44 12.5068 35.4934 4.00024 25 4.00024C14.5066 4.00024 6 12.5068 6 23.0002C6 28.2469 8.12665 32.9969 11.565 36.4353C12.4434 37.3137 13.4075 38.1066 14.4437 38.8002C14.9592 39.1454 15.4547 39.4659 16.0043 39.7603C16.0043 40.0084 16.0043 41.4218 16.0043 44.0002C27.9733 44.0002 33.9579 44.0002 33.9579 44.0002Z"/><path d="M18 27.0002C20.2091 27.0002 22 25.2094 22 23.0002L18 19.0002C15.7909 19.0002 14 20.7911 14 23.0002C14 25.2094 15.7909 27.0002 18 27.0002Z"/><path d="M32 27.0002C29.7909 27.0002 28 25.2094 28 23.0002L32 19.0002C34.2091 19.0002 36 20.7911 36 23.0002C36 25.2094 34.2091 27.0002 32 27.0002Z"/><path d="M22 34.0002L24.9379 31.0002L28 33.8965"/>';
    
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

module.exports = Toxins;
