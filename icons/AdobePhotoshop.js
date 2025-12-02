'use strict';

var React = require('react');

function AdobePhotoshop(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16,17v6c5,0,5-2.2,5-3s0-3-5-3Z" fill="__FILL_COLOR__"/>   <path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM16,27v6c0,1.2-0.8,2-2,2s-2-0.8-2-2V15c0-1.2 0.8-2,2-2h2c5.6,0,9,2.6,9,7s-3.4,7-9,7ZM31.8,25.2c1.6 0.6,4.2 1.8,4.2,4.8s-0.4,2.4-1.4,3.2c-1.6 1.6-4.2 1.8-5.8 1.8s-0.8,0-1,0c-1,0-2-1-1.8-2.2,0-1 1-2,2.2-1.8 1.2,0,3,0,3.8-0.6,0,0,0,0,0-0.4,0-0.4-0.2-0.6-1.8-1.2-1.6-0.6-4.2-1.8-4.2-4.8s0.4-2.4 1.4-3.4c1.8-1.8,5-1.8,6.4-1.6h0.2c1.2,0,2,1,2,2s-0.8,2-2,2h-0.4c-2.4,0-3.2 0.2-3.4 0.6,0,0,0,0,0,0.4s0.2 0.6 1.8 1.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 6H9C7.34315 6 6 7.34315 6 9V39C6 40.6569 7.34315 42 9 42H39C40.6569 42 42 40.6569 42 39V9C42 7.34315 40.6569 6 39 6Z"/><path d="M14 15V33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M16 25C19 25 23 24.2 23 20C23 15.8 19 15 16 15H14V25H16Z"/><path d="M34 21.0246C33 21.0246 28 20.5266 28 24.0123C28 27.4979 34 26.5021 34 29.9877C34 33.4734 28 32.9754 28 32.9754"/>';
    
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

module.exports = AdobePhotoshop;
