'use strict';

var React = require('react');

function FEightKey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<circle cx="30" cy="29" r="2" fill="__FILL_COLOR__"/>   <path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM21,22c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-16c0-1.2 0.8-2,2-2h7c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5v4h5ZM36,29c0,3.4-2.6,6-6,6s-6-2.6-6-6,0.8-3.4,2-4.4c-1.2-1.2-2-2.6-2-4.4,0-3.4,2.6-6,6-6s6,2.6,6,6-0.8,3.4-2,4.4c1.2 1.2,2,2.6,2,4.4Z" fill="__FILL_COLOR__"/>   <circle cx="30" cy="20" r="2" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M30 24C32.2091 24 34 22.2091 34 20C34 17.7909 32.2091 16 30 16C27.7909 16 26 17.7909 26 20C26 22.2091 27.7909 24 30 24Z"/><path d="M30 33C32.2091 33 34 31.2091 34 29C34 26.7909 32.2091 25 30 25C27.7909 25 26 26.7909 26 29C26 31.2091 27.7909 33 30 33Z"/><path d="M21 16H14V32"/><path d="M14 24H21"/>';
    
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

module.exports = FEightKey;
