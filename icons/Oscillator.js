'use strict';

var React = require('react');

function Oscillator(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M35,32H13c-4.4,0-8-3.6-8-8v-15c0-1.2 0.8-2,2-2s2,0.8,2,2v15c0,2.2 1.8,4,4,4h22c2.2,0,4-1.8,4-4v-15c0-1.2 0.8-2,2-2s2,0.8,2,2v15c0,4.4-3.6,8-8,8Z" fill="__FILL_COLOR__"/>   <path d="M35,2H13c-4.4,0-8,3.6-8,8s3.6,8,8,8h22c4.4,0,8-3.6,8-8s-3.6-8-8-8ZM15,12c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM21,12c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM27,12c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM33,12c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M19,30v14" fill="none"/>   <path d="M29,30v14" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 9V24C7 27.3137 9.68629 30 13 30H35C38.3137 30 41 27.3137 41 24V9"/><path d="M7 10C7 6.68629 9.68629 4 13 4H35C38.3137 4 41 6.68629 41 10C41 13.3137 38.3137 16 35 16H13C9.68629 16 7 13.3137 7 10Z"/><circle cx="15" cy="10" r="2"/><circle cx="21" cy="10" r="2"/><circle cx="27" cy="10" r="2"/><circle cx="33" cy="10" r="2"/><path d="M19 30V44"/><path d="M29 30V44"/>';
    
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

module.exports = Oscillator;
