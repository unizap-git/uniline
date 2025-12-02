'use strict';

var React = require('react');

function CryingBaby(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,22c0,0-0.2,0-0.4,0-1.6-8.4-8.6-14.8-17-15.8,0-0.2 0.2-0.4 0.4-0.4 1-0.6 1.2-1.8 0.8-2.8-0.6-1-1.8-1.2-2.8-0.8-0.8 0.4-1.2 1-1.6 1.6-1.2-1-3-1.8-5.4-1.8s-2,0.8-2,2,0.8,2,2,2,1.4,0,2,0.4c-7.8 1.6-14,7.8-15.6,15.6,0,0-0.2,0-0.4,0-1.2,0-2,0.8-2,2v4c0,1.2 0.8,2,2,2s0.2,0,0.4,0c1.8,9.2,10,16,19.6,16s17.8-7,19.6-16c0,0,0.2,0,0.4,0,1.2,0,2-0.8,2-2v-4c0-1.2-0.8-2-2-2ZM13,25v-3.4c-0.4-0.2-0.8-0.8-1-1.4,0-1 0.6-2.2 1.6-2.4l6-1c1,0,2.2 0.6,2.4 1.6,0,1-0.6,2.2-1.6,2.4l-3.4 0.6v3.4c0,1.2-0.8,2-2,2s-2-0.8-2-2ZM31.8,36.8c-0.2,0-0.6 0.2-0.8 0.2-0.8,0-1.4-0.4-1.8-1,0,0-1.6-3-5.2-3s-5.2,2.8-5.2,3c-0.6 1-1.8 1.4-2.6 0.8s-1.4-1.6-0.8-2.6,2.6-5.2,8.8-5.2,8.6,4.8,8.8,5.2c0.4 1,0,2.2-0.8,2.6ZM35,21.6v3.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3.4l-3.4-0.6c-1,0-1.8-1.2-1.6-2.4,0-1 1.2-1.8,2.4-1.6l6,1c1,0,1.8 1.2 1.6,2.4,0,0.6-0.4 1-1 1.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C33.9411 44 42 35.9411 42 26C42 16.0589 33.9411 8 24 8C14.0589 8 6 16.0589 6 26C6 35.9411 14.0589 44 24 44Z"/><path d="M24 8C23.75 7 22 4 18 4"/><path d="M24 8C24.0833 7 24.6 4.8 26 4"/><path d="M31 35C31 35 29 31 24 31C19 31 17 35 17 35"/><path d="M34 20L28 19"/><path d="M20 19L14 20"/><path d="M15 20V25"/><path d="M33 20V25"/><path d="M4 24V28"/><path d="M44 24V28"/>';
    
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

module.exports = CryingBaby;
