'use strict';

var React = require('react');

function FileCabinet(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,2H6c-1.2,0-2,0.8-2,2v10c0,1.2 0.8,2,2,2h36c1.2,0,2-0.8,2-2V4c0-1.2-0.8-2-2-2ZM27,11h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,17H6c-1.2,0-2,0.8-2,2v10c0,1.2 0.8,2,2,2h36c1.2,0,2-0.8,2-2v-10c0-1.2-0.8-2-2-2ZM27,26h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,32H6c-1.2,0-2,0.8-2,2v10c0,1.2 0.8,2,2,2h36c1.2,0,2-0.8,2-2v-10c0-1.2-0.8-2-2-2ZM27,41h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 4H6V14H42V4Z"/><path d="M42 19H6V29H42V19Z"/><path d="M42 34H6V44H42V34Z"/><path d="M21 9H27"/><path d="M21 24H27"/><path d="M21 39H27"/>';
    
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

module.exports = FileCabinet;
