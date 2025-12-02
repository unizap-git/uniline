'use strict';

var React = require('react');

function FThreeKey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM21,22c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-16c0-1.2 0.8-2,2-2h7c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5v4h5ZM30.4,34c-2.6,0-4.6-1.6-5.2-3.2-0.4-1,0-2.2 0.8-2.6 1-0.4,2.2,0,2.6 0.8,0,0.4 0.8 0.8 1.8 0.8s1.6-0.2 1.6-2c0-2.6-2-2.8-3-2.8s-1.4-0.4-1.8-1c-0.4-0.6-0.4-1.4,0-2l2.8-4h-3.2c-1.2,0-2-0.8-2-2s0.8-2,2-2h7c0.8,0,1.4 0.4 1.8 1 0.4 0.6 0.4 1.4,0,2l-3.2,4.8c2.2 1,3.6,3.2,3.6,6s-2.8,6-5.6,6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M27 16H34L29.1 23.2C31.9 23.2 34 25 34 28C34 31 32 32 30.5 32C28.8333 32 27.5 31 27 30"/><path d="M21 16H14V32"/><path d="M14 24H21"/>';
    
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

module.exports = FThreeKey;
