'use strict';

var React = require('react');

function BabyTaste(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,22c0,0-0.2,0-0.4,0-1.6-8.4-8.6-14.8-17-15.8,0-0.2 0.2-0.4 0.4-0.4 1-0.6 1.2-1.8 0.8-2.8-0.6-1-1.8-1.2-2.8-0.8-0.8 0.4-1.2 1-1.6 1.6-1.2-1-3-1.8-5.4-1.8s-2,0.8-2,2,0.8,2,2,2,1.4,0,2,0.4c-7.8 1.6-14,7.8-15.6,15.6,0,0-0.2,0-0.4,0-1.2,0-2,0.8-2,2v4c0,1.2 0.8,2,2,2s0.2,0,0.4,0c1.8,9.2,10,16,19.6,16s17.8-7,19.6-16c0,0,0.2,0,0.4,0,1.2,0,2-0.8,2-2v-4c0-1.2-0.8-2-2-2ZM15,19c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4ZM32.8,33.8s0,0,0,0c0,0,0,0,0,0,0,0.2-2.6,5.2-8.8,5.2s-8.6-4.8-8.8-5.2c-0.4-1,0-2.2 0.8-2.6 1-0.4,2.2,0,2.6 0.8,0,0,1.6,2.8,5.2,2.8s0.8,0,1,0c0.4-3 1.4-7.8,5-7.8s2.2 0.4,2.8 1.4c1.2 1.8 0.4,4.6,0,5.4ZM33,23h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C33.9411 44 42 35.9411 42 26C42 16.0589 33.9411 8 24 8C14.0589 8 6 16.0589 6 26C6 35.9411 14.0589 44 24 44Z"/><path d="M24 8C23.75 7 22 4 18 4"/><path d="M24 8C24.0833 7 24.6 4.8 26 4"/><path d="M31 33C31 33 29 37 24 37C19 37 17 33 17 33"/><path d="M31 33C31 33 32.5 29 30 29C27.5 29 27 36 27 36"/><path d="M33 21H29"/><path d="M17 19V23"/><path d="M4 24V28"/><path d="M44 24V28"/>';
    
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

module.exports = BabyTaste;
