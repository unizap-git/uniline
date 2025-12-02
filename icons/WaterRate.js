'use strict';

var React = require('react');

function WaterRate(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M25.2,2.4c-0.8-0.6-1.8-0.6-2.6,0C11.6,12,6,21,6,29.4s8,16.6,18,16.6,18-7.4,18-16.6S36.4,12,25.2,2.4ZM28,25.4h1.4c0.8,0,1.4 0.6 1.4 1.4s-0.6 1.4-1.4 1.4h-1.4c-0.6,2.8-3,5-6,5.2l3,3c0.6 0.6 0.6 1.4,0,2-0.6 0.6-1.4 0.6-2,0l-5.4-5.4c-0.2-0.2-0.4-0.6-0.4-1,0-0.8 0.6-1.4 1.4-1.4h2.6c1.6,0,3.2-1,3.8-2.6h-6.4c-0.8,0-1.4-0.6-1.4-1.4s0.6-1.4 1.4-1.4h6.4c-0.4-1.6-2-2.6-3.8-2.6h-2.6c-0.8,0-1.4-0.6-1.4-1.4s0.6-1.2 1.4-1.2h10.6c0.8,0,1.4 0.6 1.4 1.4s-0.6 1.4-1.4 1.4h-2.6c0.6 0.8 1 1.8 1.2,2.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,42.2c8,0,14.6-5.9,14.6-13.2s-4.9-14.9-14.6-23.2c-9.7,8.3-14.6,16-14.6,23.2s6.5,13.2,14.6,13.2Z"/>   <path d="M30.1,19.8h-10.6M30.1,25.1h-10.6M24.8,35.5l-5.2-5.2h2.5c2.9,0,5.2-2.4,5.2-5.2s-2.4-5.2-5.2-5.2"/>';
    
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

module.exports = WaterRate;
