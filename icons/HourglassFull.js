'use strict';

var React = require('react');

function HourglassFull(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,6H7c-1.2,0-2-0.8-2-2s0.8-2,2-2h34c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M41,46H7c-1.2,0-2-0.8-2-2s0.8-2,2-2h34c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M30,24c4-3,7-9.6,9-19.6,0-0.6,0-1.2-0.4-1.6-0.4-0.4-1-0.8-1.6-0.8H11c-0.6,0-1.2 0.2-1.6 0.8-0.4 0.4-0.6 1-0.4 1.6,2,10,5,16.6,9,19.6-4,3-7,9.6-9,19.6,0,0.6,0,1.2 0.4 1.6s1 0.8 1.6 0.8h26c0.6,0,1.2-0.2 1.6-0.8 0.4-0.4 0.6-1 0.4-1.6-2-10-5-16.6-9-19.6ZM21,13h6c1.2,0,2,0.8,2,2s-0.8,2-2,2h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM29,40h-10c-1.2,0-2-0.8-2-2s0.8-2,2-2h10c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 4H41"/><path d="M7 44H41"/><path d="M11 44C13.6667 30.6611 18 23.9944 24 24C30 24.0056 34.3333 30.6722 37 44H11Z"/><path d="M37 4C34.3333 17.3389 30 24.0056 24 24C18 23.9944 13.6667 17.3278 11 4H37Z"/><path d="M21 15H27"/><path d="M19 38H29"/>';
    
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

module.exports = HourglassFull;
