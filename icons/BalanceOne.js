'use strict';

var React = require('react');

function BalanceOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36.8,12.2c-7.6-3.2-18-3.2-25.6,0-0.8 0.4-1.2 1.2-1.2,2l1,11c0,0.6 0.4 1.2 1 1.6 0.4 0.2 0.6 0.4 1 0.4s0.4,0,0.6,0c6.6-2.4,14-2.4,20.6,0,0.6 0.2 1.2,0,1.8,0,0.6-0.4 0.8-0.8 1-1.6l1-11c0-0.8-0.4-1.6-1.2-2ZM25,24.8c-0.4,0-0.6 0.2-1 0.2-0.6,0-1.4-0.4-1.8-1l-3-5c-0.6-1-0.2-2.2 0.6-2.8 1-0.6,2.2-0.2,2.8 0.6l3,5c0.6 1 0.2,2.2-0.6,2.8Z" fill="__FILL_COLOR__"/>   <path d="M42,39c0,1.6-1.4,3-3,3H9c-1.6,0-3-1.4-3-3V9c0-1.6 1.4-3,3-3h30c1.6,0,3 1.4,3,3v30Z" fill="none"/>   <path d="M29,25.4c0,0-0.2,0-0.4,0-3.2-0.4-6.2-0.4-9.4,0-1.2,0-2.2-0.6-2.2-1.6,0-1 0.6-2.2 1.6-2.2,3.6-0.6,7-0.6,10.6,0,1,0,1.8 1.2 1.6,2.2,0,1-1 1.6-2,1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M35 25C27.89 22.42 20.11 22.42 13 25L12 14C19 11 29 11 36 14L35 25Z" stroke-miterlimit="2"/><path d="M24 23L21 18" stroke-miterlimit="2"/><path d="M42 39C42 40.6569 40.6569 42 39 42H9C7.34315 42 6 40.6569 6 39L6 9C6 7.34315 7.34315 6 9 6H39C40.6569 6 42 7.34315 42 9V39Z" stroke-miterlimit="2"/><path d="M29 23.4552C25.6869 22.9349 22.3131 22.9349 19 23.4552" stroke-miterlimit="2"/>';
    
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

module.exports = BalanceOne;
