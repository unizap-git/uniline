'use strict';

var React = require('react');

function ExchangeFour(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM33,29h-13.2l3.6,3.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-7-7c0,0-0.4-0.4-0.4-0.6-0.2-0.4-0.2-1,0-1.6 0.2-0.4 0.6-0.8 1-1 0.2,0,0.6,0,0.8,0h18c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM34.8,21.8c-0.2 0.4-0.6 0.8-1 1-0.2,0-0.6,0-0.8,0H15c-1.2,0-2-0.8-2-2s0.8-2,2-2h13.2l-3.6-3.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l7,7c0,0,0.4 0.4 0.4 0.6 0.2 0.4 0.2 1,0,1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 6H9C7.34315 6 6 7.34315 6 9V39C6 40.6569 7.34315 42 9 42H39C40.6569 42 42 40.6569 42 39V9C42 7.34315 40.6569 6 39 6Z"/><path d="M15 21L33 21"/><path d="M15 27L33 27"/><path d="M33 21L26 14"/><path d="M22 34L15 27"/>';
    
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

module.exports = ExchangeFour;
