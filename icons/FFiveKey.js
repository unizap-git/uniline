'use strict';

var React = require('react');

function FFiveKey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM21,22c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-16c0-1.2 0.8-2,2-2h7c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5v4h5ZM30.4,19.6c2.6,0,5.6 1.4,5.6,7.6s-2.4,7-6.4,7-5.6-2.6-5.6-5.4 0.8-2,2-2,2,0.8,2,2,0.4 1.4 1.6 1.4,2.4-0.2,2.4-3-1-3.6-1.6-3.6c-1.8,0-3.2 1-3.2 1-0.6 0.4-1.4 0.6-2.2 0.2-0.6-0.4-1.2-1-1.2-1.8v-7c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2h-6v1.8c0.8,0,1.6-0.4,2.4-0.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M34 16H26V22.9185C26 22.9185 27.8333 21.5 30.5 21.5C33.1667 21.5 34 23.6585 34 27C34 30.3415 32.5 32 29.5556 32C26.8889 32 26 30.315 26 28.6365"/><path d="M21 16H14V32"/><path d="M14 24H21"/>';
    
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

module.exports = FFiveKey;
