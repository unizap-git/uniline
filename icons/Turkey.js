'use strict';

var React = require('react');

function Turkey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,36h40l-5,8H9l-5-8Z" fill="none"/>   <path d="M36.6,22.8c1-1.8 1.6-3.6 1.2-5.4-0.2-1.6-1.2-3-2.8-4-3-2-6.4-1.4-9 1.6-2.4,0-8.4,0-12.6,3.8-3,2.6-4.4,6.4-4.4,11.2v6c0,1.2 0.8,2,2,2h26c1.2,0,2-0.8,2-2v-5c0-4.2-1.4-6.8-2.4-8.2ZM22,25.8s-0.6 0.4-1.2 1.4-0.6 1.8-0.6 1.8c0,1.2-0.8,2-2,2s-2-0.8-2-2,0-2.2 1.4-4.2c1.2-1.8,2.6-2.6,2.8-2.6 1-0.4,2.2,0,2.6 0.8 0.4 1,0,2.2-0.8,2.6Z" fill="__FILL_COLOR__"/>   <path d="M39,9c-0.6 0.6-3.6,4.2-5,6" fill="none" stroke-miterlimit="2"/>   <circle cx="38.4" cy="7.4" r="2.4" fill="__FILL_COLOR__"/>   <circle cx="40.8" cy="9.2" r="2.6" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 36H44L39 44H9L4 36Z"/><path d="M11 30.0001V36.0001H37L37 31.0001C37 25.0001 34 23.0001 34 23.0001C36 20.5001 37 17.0001 34 15.0001C31 13.0001 28.5 15.0001 27 17.0001C27 17.0001 11 15.0001 11 30.0001Z"/><path d="M21 24C21 24 20 24.5 19 26C18 27.5 18 29 18 29"/><path d="M39 9C38.4667 9.64 35.4444 13.2667 34 15"/><circle cx="38.3557" cy="7.48259" r="2.5" transform="rotate(35.0717 38.3557 7.48259)"/><circle cx="40.8108" cy="9.20646" r="2.5" transform="rotate(35.0717 40.8108 9.20646)"/>';
    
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

module.exports = Turkey;
