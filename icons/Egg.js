'use strict';

var React = require('react');

function Egg(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,24c0,2.6-0.6,5.2-1.4,7.4-1,2.4-4.2,0-7.4,3.6-3.2,3.4-0.8,6.2-3.2,7.4-2.4 1-5.2 1.6-8,1.6-11,0-20-9-20-20S13,4,24,4s20,9,20,20Z" fill="none" stroke-miterlimit="2"/>   <path d="M24,12c-6.6,0-12,5.4-12,12s5.4,12,12,12,12-5.4,12-12-5.4-12-12-12ZM23,30c0,0-0.2,0-0.4,0-0.4,0-1.8-0.4-3-1.6s-1.6-2.8-1.6-3c0-1 0.6-2.2 1.6-2.4 1,0,2.2 0.6,2.4 1.6,0,0.2 0.2 0.8 0.4 1s0.6 0.4 1 0.4c1 0.2 1.8 1.2 1.6,2.4,0,1-1 1.6-2,1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="10"/><path d="M44.0001 24C44.0001 26.6325 43.4915 29.1463 42.5672 31.4483C41.6312 33.7794 38.4382 31.5194 35.2215 34.9695C32.0049 38.4196 34.5105 41.2363 32.017 42.3284C29.5627 43.4035 26.8511 44 24.0001 44C12.9544 44 4.00012 35.0457 4.00012 24C4.00012 12.9543 12.9544 4 24.0001 4C35.0458 4 44.0001 12.9543 44.0001 24Z"/><path d="M20 25C20 25 20.2109 26.2109 21 27C21.7891 27.7891 23 28 23 28"/>';
    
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

module.exports = Egg;
