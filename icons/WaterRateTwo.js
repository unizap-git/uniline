'use strict';

var React = require('react');

function WaterRateTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M25.2,2.4c-0.6-0.4-1.6-0.4-2.2,0-0.6 0.4-16.8,11.8-16.8,25.6s8,18,18,18,18-8,18-18S25.8,2.8,25.2,2.4ZM29.8,28.8l-4,8c-0.4 0.8-1 1.2-1.8 1.2s-0.6,0-0.8-0.2c-1-0.4-1.4-1.6-0.8-2.6l2.6-5.2h-4.8c-0.6,0-1.4-0.4-1.8-1s-0.4-1.4,0-2l4-8c0.4-1 1.6-1.4,2.6-0.8 1 0.4 1.4 1.6 0.8,2.6l-2.6,5.2h4.8c0.6,0,1.4 0.4 1.8 1s0.4 1.4,0,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M24 44C32.8366 44 40 36.8363 40 28C40 15 24 4 24 4C24 4 8 15 8 28C8 36.8366 15.1634 44 24 44Z"/><path d="M24 20L20 28H28L24 36"/>';
    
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

module.exports = WaterRateTwo;
