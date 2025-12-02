'use strict';

var React = require('react');

function CurrencyDollar(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M21,17.4c0.4-0.4 1-0.6 1.6-0.8v5.6c-0.6,0-1.2-0.4-1.6-0.8-0.8-0.6-1-1.4-1-2s0.4-1.4 1-2ZM25.6,31.4v-5.6c0.6,0,1.4 0.4 1.8 0.8 0.8 0.6 1.2 1.4 1.2,2s-0.4 1.4-1.2,2c-0.6 0.4-1.2 0.6-1.8 0.8h0Z"/>   <path d="M24,4.4C13.2,4.4,4.4,13.2,4.4,24s8.8,19.6,19.6,19.6,19.6-8.8,19.6-19.6S34.8,4.4,24,4.4ZM25.6,12c0-0.8-0.6-1.6-1.6-1.6s-1.6 0.6-1.6 1.6v1.6c-1.2 0.2-2.4 0.8-3.4 1.6-1.4 1.2-2.2,2.6-2.2,4.4s0.8,3.2,2.2,4.4c1 0.8,2.2 1.2,3.4 1.6v6c-0.6,0-1.2-0.4-1.8-0.8l-1.8-1.4c-0.6-0.4-1.6-0.4-2,0.4-0.4 0.6-0.4 1.6 0.2,2l1.8 1.4c1 0.8,2.4 1.2,3.6 1.6v1.6c0,0.8 0.6 1.6 1.6 1.6s1.6-0.6 1.6-1.6v-1.6c1.4,0,2.6-0.8,3.6-1.4 1.4-1.2,2.4-2.6,2.4-4.4s-0.8-3.2-2.4-4.4c-1-0.8-2.4-1.4-3.6-1.6v-6c0.6,0,1.2 0.4 1.6 0.8l0.8 0.6c0.6 0.6 1.6 0.4,2.2-0.2s0.4-1.6-0.2-2.2l-0.8-0.6c-1-0.8-2.2-1.2-3.4-1.6,0,0,0-1.6,0-1.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,12v24M18,30.4l1.8,1.3c2.3,1.8,6.1,1.8,8.5,0,2.3-1.8,2.3-4.6,0-6.4-1.2-.9-2.7-1.3-4.2-1.3s-2.9-.4-4-1.3c-2.2-1.8-2.2-4.6,0-6.4s5.8-1.8,8,0l.8.7M42,24c0,9.9-8.1,18-18,18S6,33.9,6,24,14.1,6,24,6s18,8.1,18,18Z"/>';
    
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

module.exports = CurrencyDollar;
