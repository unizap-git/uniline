'use strict';

var React = require('react');

function CurrencyPound(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,4.4C13.2,4.4,4.4,13.2,4.4,24s8.8,19.6,19.6,19.6,19.6-8.8,19.6-19.6S34.8,4.4,24,4.4ZM19.6,19c0.2-2.4,2.4-4.2,5-4,1,0,2,0.6,2.8 1.2 0.6 0.6 1.6 0.6,2.2,0,0.6-0.6 0.6-1.4,0-2-3-3-7.6-3-10.6,0-1.2 1.2-2,2.8-2.2,4.6,0,0.6,0,1.2,0,1.6l0.4,2.2h-0.4c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h0.8v2c0.4 1.6 0.2,3-0.4,4.4v0.4c-0.6 0.8-0.4 1.6 0.4,2,0.4,0,0.8 0.2 1.2,0l3-1c0.6-0.2 1.2-0.2 1.8,0l1.4 0.4c1.6 0.6,3.2 0.4,4.6-0.4l1.4-0.6c0.8-0.4 1-1.2 0.6-2-0.4-0.8-1.2-1-2-0.6,0,0,0,0,0,0l-1.4 0.6c-0.8 0.4-1.6 0.4-2.2,0l-1.4-0.4c-1.2-0.4-2.6-0.4-3.8,0h0c0.2-1.2 0.2-2.4,0-3.6v-1.6c-0.2,0,3.4,0,3.4,0,0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-4l-0.4-2.6c0-0.2,0-0.6,0-1Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M28.2,15.3c-2.3-2.3-6.1-2.3-8.5,0-1,1-1.6,2.2-1.7,3.6,0,.4,0,.9,0,1.3l1,7.1c.3,1.8,0,3.7-.9,5.3l-.2.5,3.1-1c.9-.3,1.9-.3,2.8,0l1.3.4c1.1.4,2.4.3,3.4-.2l1.3-.7M16.5,24h7.5M42,24c0,9.9-8.1,18-18,18S6,33.9,6,24,14.1,6,24,6s18,8.1,18,18Z"/>';
    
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

module.exports = CurrencyPound;
