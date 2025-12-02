'use strict';

var React = require('react');

function Hospital(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,21h10v22h-10" fill="none"/>   <path d="M33,3H5c-1.2,0-2,0.8-2,2v38c0,1.2 0.8,2,2,2h28c1.2,0,2-0.8,2-2V5c0-1.2-0.8-2-2-2ZM25,23h-4v4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33 5H5V43H33V5Z"/><path d="M33 21H43V43H33"/><path d="M13 21H25"/><path d="M19 15V27"/>';
    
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

module.exports = Hospital;
