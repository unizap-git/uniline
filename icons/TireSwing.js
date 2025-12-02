'use strict';

var React = require('react');

function TireSwing(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.4,5.4c0.8-0.8 0.8-2,0-2.8-0.8-0.8-2-0.8-2.8,0,0,0-5.8,5.4-18.6,5.4S5.6,2.8,5.4,2.6c-0.8-0.8-2-0.8-2.8,0-0.8 0.8-0.8,2,0,2.8 0.2 0.2,6.2,6,19.4,6.6v2h-4c-5.4,0-9.6,6.4-10,14.8,0,0,0,0,0,0s0,0,0,0c0,0.2,0,0.6,0,0.8,0,9,4.4,16,10,16h12c5.6,0,10-7,10-16s-4.4-16-10-16h-4v-2c13.2-0.6,19.2-6.2,19.4-6.6ZM12.8,24h7.8c-0.2 1-0.4,2-0.6,3h-8c0-1 0.4-2,0.6-3ZM12,31h8c0,1.4 0.2,2.8 0.4,4h-8c-0.2-1.2-0.4-2.6-0.6-4ZM18,42c-1.4,0-2.8-1.2-3.8-3h7.6c0.4 1.2 1,2.2 1.6,3h-5.4ZM22.2,20h-7.4c1-1.2,2.2-2,3.2-2h5.4c-0.4 0.6-0.8 1.2-1.2,2ZM30,22c2.8,0,5,3.4,5,8s-2.2,8-5,8-5-3.4-5-8,2.2-8,5-8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 4C4 4 10 10 24 10C38 10 44 4 44 4"/><path d="M24 10V16"/><ellipse cx="30" cy="30" rx="8" ry="14"/><ellipse cx="30" cy="30" rx="3" ry="6"/><path d="M18 44C13.5817 44 10 37.732 10 30C10 22.268 13.5817 16 18 16"/><path d="M30 16H18"/><path d="M30 44H18"/><path d="M22 29H10"/><path d="M23 22L12 22"/><path d="M23 37H12"/>';
    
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

module.exports = TireSwing;
