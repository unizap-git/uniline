'use strict';

var React = require('react');

function TestTube(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M18,4h12" fill="none"/>   <path d="M30,8h-12c-1.2,0-2,0.8-2,2v28c0,4.4,3.6,8,8,8s8-3.6,8-8V10c0-1.2-0.8-2-2-2ZM26,28c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1ZM26,21c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3Z" fill="__FILL_COLOR__"/>   <path d="M30,37h-11c-1.2,0-2-0.8-2-2s0.8-2,2-2h11c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18 4H30"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24 44C27.3137 44 30 41.3137 30 38V10H18V38C18 41.3137 20.6863 44 24 44Z"/><path d="M24 27V28"/><path d="M24 18V21"/><path d="M19 35H30"/>';
    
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

module.exports = TestTube;
