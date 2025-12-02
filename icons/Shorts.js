'use strict';

var React = require('react');

function Shorts(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.8,32.2l-6.8-16.6V6c0-1.2-0.8-2-2-2H11c-1.2,0-2,0.8-2,2v9.6l-6.8,16.6c-0.4 1,0,2,0.8,2.4l15,9c0.8 0.6,2,0.4,2.6-0.4l3.4-4.2,3.4,4.2c0.4 0.4 1 0.8 1.6 0.8s0.8,0,1-0.2l15-9c0.8-0.6 1.2-1.6 0.8-2.4ZM37,18H11c-1.2,0-2-0.8-2-2s0.8-2,2-2h26c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M38.8,22.2c-0.8,0-1.6-0.4-1.8-1.2l-1.8-4.2c0-0.2,0-0.4,0-0.8v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v1.6l1.6,3.8c0.4 1,0,2.2-1,2.6-0.2,0-0.6,0-0.8,0Z" fill="__FILL_COLOR__"/>   <path d="M9.2,22.2c-0.2,0-0.6,0-0.8,0-1-0.4-1.6-1.6-1-2.6l1.6-3.8v-1.6c0-1.2 0.8-2,2-2s2,0.8,2,2v2c0,0.2,0,0.6,0,0.8l-1.8,4.2c-0.4 0.8-1 1.2-1.8 1.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M37 6H11V16L4 33L19 42L24 36L29 42L44 33L37 16V6Z"/><path d="M11 14C9.89543 14 9 14.8954 9 16C9 17.1046 9.89543 18 11 18V14ZM37 18C38.1046 18 39 17.1046 39 16C39 14.8954 38.1046 14 37 14V18ZM11 18L37 18V14L11 14V18Z"/><path d="M37 14V16L38.75 20.25"/><path d="M11 14V16L9.25 20.25"/>';
    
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

module.exports = Shorts;
