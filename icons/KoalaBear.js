'use strict';

var React = require('react');

function KoalaBear(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,7.8c-1.4-1.4-3.6-2-6.2-1.8-3 0.4-6.4,2-8,4-1.8-0.6-3.8-1-5.8-1s-4,0.4-5.8 1c-1.6-2-5-3.6-8-4-2.6-0.4-4.6 0.2-6.2 1.8-2.2,2-3,8,0,15.8 0.2 0.6 0.6 1 1.2 1.2,0,0,0.4,0,0.6,0,0.4,0,0.8,0,1.2-0.4h0c0,0.4,0,0.8,0,1.4,0,9.4,7.6,17,17,17s17-7.6,17-17,0-1,0-1.6h0c0.4 0.4 0.8 0.6 1.2 0.6s0.4,0,0.6,0c0.6,0,1-0.6 1.2-1.2,2.8-7.8,2-13.8,0-15.8ZM8.8,18.4l-2,1.4c-1.4-5.2-0.6-8.4,0-9,0,0,0,0,0,0,0.8-0.8,2-0.8,2.8-0.6 1.8 0.2,3.6 1.2,4.8,2-2.4 1.6-4.2,3.8-5.6,6.4ZM17,25.4c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM24,37c-2.8,0-5-2.4-5-5.4s2.2-6.6,3.2-8.4c0.6-1.4,2.8-1.4,3.6,0,1 1.8,3.2,6.4,3.2,8.4s-2.2,5.4-5,5.4ZM31,25.4c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM41.2,19.8l-2-1.4c-1.2-2.6-3.2-4.8-5.6-6.4 1-0.8,2.8-1.8,4.8-2,0.8,0,2.2,0,3 0.8 0.6 0.6 1.2,3.8,0,9Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="26" r="15"/><path d="M21 31.5625C21 29.664 24 24 24 24C24 24 27 29.664 27 31.5625C27 33.461 25.6569 35 24 35C22.3431 35 21 33.461 21 31.5625Z"/><circle cx="17.0391" cy="23.4932" r="2"/><circle cx="31.0391" cy="23.4932" r="2"/><path d="M17 11.9269C15.6214 9.52446 8.49451 6.09319 5.34959 9.30595C4.01392 10.4178 2.98594 15.4499 5.72704 23L10 19.9798"/><path d="M31 11.9269C32.3786 9.52446 39.5055 6.0932 42.6504 9.30595C43.9861 10.4178 45.0141 15.4499 42.273 23L38 19.9802"/>';
    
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

module.exports = KoalaBear;
