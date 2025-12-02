'use strict';

var React = require('react');

function BigClock(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,23.8v20.2c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-20.2c0-12-9.8-21.8-22-21.8ZM24,38c-7.8,0-14-6.2-14-14s6.2-14,14-14,14,6.2,14,14-6.2,14-14,14Z" fill="__FILL_COLOR__"/>   <path d="M28,30c-0.6,0-1,0-1.4-0.6l-4-4c-0.4-0.4-0.6-0.8-0.6-1.4v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v5.2l3.4,3.4c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 4C12.9543 4 4 12.8648 4 23.8V44H44V23.8C44 12.8648 35.0457 4 24 4Z"/><circle cx="24" cy="24" r="12"/><path d="M24 18V24L28 28"/>';
    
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

module.exports = BigClock;
