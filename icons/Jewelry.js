'use strict';

var React = require('react');

function Jewelry(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30,24.2c0,2.4-0.4,4.2-0.8,5.8 0.8-0.4 1.4-0.8,2-1.4 1.4-1.4 1.8-3.4,2-4.6-1.6,0-2.6,0-3 0.2Z" fill="__FILL_COLOR__"/>   <path d="M18,24.2c-0.6-0.2-2-0.4-4.2-0.2,0,1.4 0.8,3 1.8,4.2 1.2 1.2,2,1.8,3.4,2.4-0.6-1.6-1-3.6-1-6.2Z" fill="__FILL_COLOR__"/>   <path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM34,31.2c-3.4,3.6-9.4,3.8-10,3.8h0c-5.8,0-8.4-1.4-11.2-4.2-2.4-2.4-3.4-7-2.8-9.4l0.4-1.4h1.4c3-0.4,5.2-0.4,6.6,0,0.8-4.4,3.2-6.6,5.2-7h0.4c0,0,0.4,0,0.4,0,1.8 0.2,4.4,2,5.4,7 1.4-0.2,3.2-0.4,5.6,0h1.4c0,0,0.2 1.6 0.2 1.6 0.4,2,0,6.4-2.8,9.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="20"/><path d="M20 24C20 17.6364 22.6275 15.3535 24 15C25.22 15.1768 28 17.2121 28 24C28 30.7879 25.22 33 24 33C22.6275 32.8232 20 30.3636 20 24Z"/><path d="M19.9995 22.9999C18.4464 21.4623 13.6179 21.8398 12.0002 21.9999C11.5149 23.7617 12.3521 27.4922 14.2934 29.4142C16.72 31.8166 18.6609 32.9999 23.9995 32.9999"/><path d="M28 22.9999C29.4358 21.4668 33.5044 21.8402 35 21.9999C35.2991 23.5969 35.1402 27.1878 32.6276 29.8707C30.115 32.5536 25.5 32.9999 24 32.9999"/>';
    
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

module.exports = Jewelry;
