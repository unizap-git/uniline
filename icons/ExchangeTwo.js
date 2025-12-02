'use strict';

var React = require('react');

function ExchangeTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40.2,16.4l-15-12c-0.8-0.6-1.8-0.6-2.4,0l-15,12c-0.4 0.4-0.8 1-0.8 1.6v24c0,1.2 0.8,2,2,2h30c1.2,0,2-0.8,2-2v-24c0-0.6-0.2-1.2-0.8-1.6ZM19,36c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4ZM26,36c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6ZM23.6,25.4l-1.8-1.8-3.6,2.8c-0.4 0.2-0.8 0.4-1.2 0.4s-1.2-0.2-1.6-0.8c-0.6-0.8-0.6-2.2 0.4-2.8l5-4c0.8-0.6,2-0.6,2.6,0l1.8 1.8,4.6-3.8c0.8-0.8,2.2-0.6,2.8 0.2 0.8 0.8 0.6,2.2-0.2,2.8l-6,5c-0.8 0.6-2,0.6-2.6,0ZM33,36c0,1.2-0.8,2-2,2s-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9 18V42H39V18L24 6L9 18Z"/><path d="M24 30V36"/><path d="M31 26V36"/><path d="M17 32V36"/><path d="M17 25L22 21L25 24L31 19"/>';
    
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

module.exports = ExchangeTwo;
