'use strict';

var React = require('react');

function ZoomIn(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M21,2C10.6,2,2,10.6,2,21s8.6,19,19,19,19-8.6,19-19S31.4,2,21,2ZM27,23h-4v4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4h-4s0,0,0,0c-1.2,0-2-0.8-2-2,0-1.2 0.8-2,2-2h4v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4h4s0,0,0,0c1.2,0,2,0.8,2,2,0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M33.2,33.2l8.4,8.4" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M21 38C30.3888 38 38 30.3888 38 21C38 11.6112 30.3888 4 21 4C11.6112 4 4 11.6112 4 21C4 30.3888 11.6112 38 21 38Z"/><path d="M21 15L21 27"/><path d="M15.0156 21.0156L27 21"/><path d="M33.2216 33.2217L41.7069 41.707"/>';
    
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

module.exports = ZoomIn;
