'use strict';

var React = require('react');

function CurrencyEuro(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,4.4C13.2,4.4,4.4,13.2,4.4,24s8.8,19.6,19.6,19.6,19.6-8.8,19.6-19.6S34.8,4.4,24,4.4ZM20.2,18.6c2-2,5-2.8,7.8-1.8 0.8 0.2 1.6,0,2-1s0-1.6-1-2h0c-5-1.8-10.6 0.6-13,5.4h-1c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h0c0,1,0,2,0,3h0c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h1c2.4,4.8,8,7.2,13,5.4 0.8-0.2 1.2-1.2 1-2-0.2-0.8-1.2-1.2-2-1-3 1-6.6,0-8.6-2.6h6c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-7.4c-0.2-1-0.2-2,0-3h7.4c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-6c0.2-0.2 0.4-0.6 0.6-0.8Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M28.5,15.5c-4.7-1.7-9.8.8-11.5,5.5-1.7,4.7.8,9.8,5.5,11.5,1.9.7,4.1.7,6,0M15,21h10.5M15,27h10.5M42,24c0,10-8.1,18-18,18S6,34,6,24,14,6,24,6s18,8.1,18,18Z"/>';
    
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

module.exports = CurrencyEuro;
