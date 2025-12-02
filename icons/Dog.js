'use strict';

var React = require('react');

function Dog(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,17.8c0.8-8-4.4-13.6-7.2-14.6-1-0.4-2.2,0-2.6 1.2l-1.4,3.8c-1.8-0.6-3.6-1-5.6-1s-3.8 0.4-5.6 1l-1.4-3.8c-0.4-1-1.6-1.6-2.6-1.2-2.8 1-8,6.6-7.2,14.6-1.8,3.4-3,7-3,10.6,0,10,7.8,16.4,20,16.4s20-6.4,20-16.4-1-7.4-3-10.6ZM11.8,12c0.6-1.6 1.6-3,2.4-3.8l0.6 1.6c-1 0.6-2,1.4-3,2.2ZM28,15c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM20,15c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM27,33.6c-1.4,0-2.4-0.4-3-1-0.6 0.4-1.6 1-3 1-2.8,0-5-2.2-5-5s0.8-2,2-2,2,0.8,2,2,0.4 1 1 1 0.6,0,0.6,0c0,0,0.2-0.4 0.2-0.8-2-1.4-2-2.4-2-2.8,0-1.4 1-3.2,4-3.2s4,1.8,4,3.2,0,1.4-2,2.8c0,0.4,0,0.6 0.2 0.8,0,0,0.4,0,0.6,0,0.6,0,1-0.4 1-1,0-1.2 0.8-2,2-2s2,0.8,2,2c0,2.8-2.2,5-5,5ZM33.2,9.6l0.6-1.6c0.8 0.8 1.8,2.2,2.4,3.8-1-0.8-2-1.6-3-2.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17.0001 10L14.9999 5C12.8332 5.83333 8.2 10.8 9 18"/><path d="M30.9999 10L33.0001 5C35.1668 5.83333 39.8 10.8 39 18"/><path d="M42 28.5C42 38.165 33.9411 43 24 43C14.0589 43 6 38.165 6 28.5C6 18.835 14.0589 9 24 9C33.9411 9 42 18.835 42 28.5Z"/><circle cx="20" cy="17" r="2"/><circle cx="28" cy="17" r="2"/><path d="M24 26C24 27.6569 24.5 31.5 21 31.5C19.3431 31.5 18 30.1569 18 28.5"/><path d="M24.0249 26C24.0249 27.6569 23.5249 31.5 27.0249 31.5C28.6818 31.5 30.0249 30.1569 30.0249 28.5"/><path d="M26 25.75C26 26.4404 24 27.5 24 27.5C24 27.5 22 26.4404 22 25.75C22 25.0596 22.5 24.5 24 24.5C25.5 24.5 26 25.0596 26 25.75Z"/>';
    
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

module.exports = Dog;
