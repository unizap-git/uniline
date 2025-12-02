'use strict';

var React = require('react');

function MacFinder(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M34,42h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M30,10h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,6H6c-2.2,0-4,1.8-4,4v28c0,2.2 1.8,4,4,4h22c-1,0-2-0.8-2-1.8l-0.4-6.2c-0.6,0-1,0-1.6,0-7.4,0-12-3.2-12.2-3.4-0.8-0.6-1.2-1.8-0.4-2.8 0.6-0.8 1.8-1.2,2.8-0.4,0,0,3.8,2.6,9.8,2.6s0.8,0,1.4,0v-3h-4.4c-1,0-1.8-0.8-2-1.8-1-7.6,4-17.8,4.2-18.2 0.4-1 1.6-1.4,2.6-0.8 1 0.4 1.4 1.6 0.8,2.6,0,0-4,8-4,14.2h4.2c1,0,2,0.8,2,1.8v4.4c3.2-0.8,4.8-2,4.8-2,1-0.6,2.2-0.4,2.8 0.4 0.6 0.8 0.4,2.2-0.4,2.8,0,0-2.6 1.8-6.6,2.8l0.4,6.6c0,1.2-0.8,2-1.8,2.2,0,0,0,0,0,0h14c2.2,0,4-1.8,4-4V10c0-2.2-1.8-4-4-4ZM16,18c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2ZM36,18c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 38V10C44 8.89543 43.1046 8 42 8H6C4.89543 8 4 8.89543 4 10V38C4 39.1046 4.89543 40 6 40H42C43.1046 40 44 39.1046 44 38Z"/><path d="M24.9999 8C24.9999 8 19.9999 18 20.9999 25H26.9999L27.9999 40"/><path d="M34 40H22"/><path d="M30 8H18"/><path d="M34 16V18"/><path d="M14 16V18"/><path d="M13 29C13 29 17.1905 32 24 32C30.8095 32 35 29 35 29"/>';
    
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

module.exports = MacFinder;
