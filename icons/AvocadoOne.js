'use strict';

var React = require('react');

function AvocadoOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M7,32c3,5,8,8,13,9s10.8,0,15-3c6-4.4,8-12,8-17s-2-10.4-3-12-3-2-3-2" fill="none"/>   <path d="M38.8,5.6c-1.6-1.4-3.6-1.8-6-1.6-2.2 0.4-4.2 1.8-6.2,3.2-1.8 1.4-3.8,2.8-6.2,3.8-1.6 0.6-3.2 0.6-4.8 0.8-2.8,0-5.8 0.4-8.6,2.6C1.2,18.6,0,25.2,3.2,31c2.8,4.6,7.4,7,13.8,7s10.6-1.8,15.4-6.6c6.4-6.4,8.6-16.6,8.6-20.4s-0.8-4.2-2.2-5.4ZM26.2,26.6c-1.6 1.8-3.2,2.4-5.4,2.4s-4-1-5.2-2.8c-1.4-2.4-0.8-5 1.4-6.8 1.2-1,2.4-1,3.2-1 0.4,0,0.8,0,1,0h0c0.4,0,1-0.6 1.4-1 0.6-0.6 1.4-1.2,2.4-1.2 1,0,2,0,2.8 0.8 0.8 0.6 1.2 1.6 1.2,2.8,0,1.6-0.8,4.8-2.8,7Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 32C10 37 15 40 20 41C25 42 30.8085 41.1437 35 38C41 33.5 43 26 43 21C43 16 41 10.5 40 9C39 7.5 37 7 37 7"/><path d="M21.0002 12.9999C16.6452 14.6045 12 12.9999 8.00015 15.9999C3.30352 19.5225 1.99983 24.9999 5.00015 29.9999C7.35207 33.9193 10.9997 35.9999 16.9997 35.9999C22.9997 35.9999 26.7643 34.2353 30.9997 29.9999C36.9997 23.9999 38.9997 14.4999 38.9997 10.9999C38.9997 7.49987 36.5 5.49986 32.9997 5.99986C29.4994 6.49986 26.5726 10.9466 21.0002 12.9999Z"/><path d="M21.9452 20.1174C20.7223 20.5976 19.4178 20.1174 18.2945 21.0152C16.9755 22.0693 16.6094 23.7083 17.452 25.2045C18.1125 26.3774 19.1368 27 20.8218 27C22.5068 27 23.564 26.472 24.7534 25.2045C26.4383 23.4091 27 20.5663 27 19.519C27 18.4716 26.298 17.8731 25.315 18.0228C24.3321 18.1724 23.5101 19.503 21.9452 20.1174Z"/>';
    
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

module.exports = AvocadoOne;
