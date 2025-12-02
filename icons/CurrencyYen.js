'use strict';

var React = require('react');

function CurrencyYen(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,4.4C13.2,4.4,4.4,13.2,4.4,24s8.8,19.6,19.6,19.6,19.6-8.8,19.6-19.6S34.8,4.4,24,4.4ZM19.2,14.2c-0.4-0.6-1.4-0.8-2-0.4-0.6 0.4-0.8 1.4-0.4,2l4.4,6.6h-3.2c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h4.4v3h-4.4c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h4.4v3c0,0.8 0.6 1.6 1.6 1.6s1.6-0.6 1.6-1.6v-3h4.4c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-4.4v-3h4.4c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-3.2l4.4-6.6c0.4-0.6 0.2-1.6-0.4-2s-1.6-0.2-2,0.4c0,0,0,0,0,0l-4.8,7.2-4.8-7.2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18,15l6,9M24,24l6-9M24,24v10.5M30,24h-12M30,30h-12M42,24c0,9.9-8.1,18-18,18S6,33.9,6,24,14.1,6,24,6s18,8.1,18,18Z"/>';
    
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

module.exports = CurrencyYen;
