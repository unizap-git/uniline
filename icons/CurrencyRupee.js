'use strict';

var React = require('react');

function CurrencyRupee(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,4.4C13.2,4.4,4.4,13.2,4.4,24s8.8,19.6,19.6,19.6,19.6-8.8,19.6-19.6S34.8,4.4,24,4.4ZM18,15c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h3c2,0,3.6 1.2,4.2,3h-7.2c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h7.2c-0.6 1.8-2.4,3-4.2,3h-3c-0.8,0-1.4 0.6-1.4 1.6,0,0.4,0,0.8 0.4 1l6,6c0.6 0.6 1.6 0.6,2.2,0,0.6-0.6 0.6-1.6,0-2.2,0,0,0,0,0,0l-3.4-3.4c3.4-0.2,6-2.8,6.8-6h1.6c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-1.6c-0.2-1-0.6-2.2-1.4-3h3c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-12Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M30,16.5h-12M30,22.5h-12M24,34.5l-6-6h3c3.3,0,6-2.7,6-6s-2.7-6-6-6M42,24c0,9.9-8.1,18-18,18S6,33.9,6,24,14.1,6,24,6s18,8.1,18,18Z"/>';
    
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

module.exports = CurrencyRupee;
