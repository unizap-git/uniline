'use strict';

var React = require('react');

function Transaction(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM12,23c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2ZM35.6,26.2l-8,10c-0.4 0.4-1 0.8-1.6 0.8s-0.8,0-1.2-0.4l-5-4c-0.8-0.6-1-2-0.4-2.8 0.6-0.8,2-1,2.8-0.4l3.4,2.8,6.8-8.4c0.6-0.8,2-1,2.8-0.4 0.8 0.6 1,2,0.4,2.8ZM34,17H14c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 6H9C7.34315 6 6 7.34315 6 9V39C6 40.6569 7.34315 42 9 42H39C40.6569 42 42 40.6569 42 39V9C42 7.34315 40.6569 6 39 6Z"/><path d="M21 31L26 35L34 25"/><path d="M14 15H34"/><path d="M14 23L22 23"/>';
    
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

module.exports = Transaction;
