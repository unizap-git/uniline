'use strict';

var React = require('react');

function AsteriskKey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM31.6,27c1 0.6 1.2 1.8 0.4,2.8-0.4 0.6-1 0.8-1.6 0.8s-0.8,0-1.2-0.4l-3.4-2.4v4.2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4.2l-3.4,2.4c-0.4 0.2-0.8 0.4-1.2 0.4-0.6,0-1.2-0.2-1.6-0.8-0.6-1-0.4-2.2 0.4-2.8l4.2-3-4.2-3c-1-0.6-1.2-1.8-0.4-2.8 0.6-1 1.8-1.2,2.8-0.4l3.4,2.4v-4.2c0-1.2 0.8-2,2-2s2,0.8,2,2v4.2l3.4-2.4c1-0.6,2.2-0.4,2.8 0.4 0.6 1 0.4,2.2-0.4,2.8l-4.2,3,4.2,3Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M24 16V32"/><path d="M17.447 19.4114L30.5535 28.5886"/><path d="M30.5532 19.4114L17.4468 28.5886"/>';
    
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

module.exports = AsteriskKey;
