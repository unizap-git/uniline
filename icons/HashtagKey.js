'use strict';

var React = require('react');

function HashtagKey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="21" y="21" width="6" height="6" fill="__FILL_COLOR__"/>   <path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM32,27c1.2,0,2,0.8,2,2s-0.8,2-2,2h-1v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-6v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1v-6h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h6v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h1c1.2,0,2,0.8,2,2s-0.8,2-2,2h-1v6h1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M19 16V32"/><path d="M29 16V32"/><path d="M16 19H32"/><path d="M16 29H32"/>';
    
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

module.exports = HashtagKey;
