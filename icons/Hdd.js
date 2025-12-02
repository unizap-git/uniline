'use strict';

var React = require('react');

function Hdd(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M37,2H11c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h26c2.2,0,4-1.8,4-4V6c0-2.2-1.8-4-4-4ZM16,8c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM16,40c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM18,30c-0.6,0-1,0-1.4-0.6-0.8-0.8-0.8-2,0-2.8l6-6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-6,6c-0.4 0.4-1 0.6-1.4 0.6ZM32,40c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM24,32c-1.2,0-2-0.8-2-2s0.8-2,2-2c3.4,0,6-2.6,6-6s-2.6-6-6-6-6,2.6-6,6-0.8,2-2,2-2-0.8-2-2c0-5.6,4.4-10,10-10s10,4.4,10,10-4.4,10-10,10ZM32,12c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="9" y="4" width="30" height="40" rx="2"/><circle cx="32" cy="10" r="2"/><circle cx="16" cy="10" r="2"/><circle cx="32" cy="38" r="2"/><circle cx="16" cy="38" r="2"/><path d="M24 30C28.4183 30 32 26.4183 32 22C32 17.5817 28.4183 14 24 14C19.5817 14 16 17.5817 16 22"/><path d="M24 22L18 28"/>';
    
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

module.exports = Hdd;
