'use strict';

var React = require('react');

function Poker(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,11.8l8-1.8v34L4,11.8Z" fill="none"/>   <path d="M42,2H12c-1.2,0-2,0.8-2,2v40c0,1.2 0.8,2,2,2h30c1.2,0,2-0.8,2-2V4c0-1.2-0.8-2-2-2ZM20,14c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4ZM28.6,31.2c-0.4 0.4-1 0.8-1.6 0.8s-1.2-0.2-1.6-0.8l-5-6c-0.6-0.8-0.6-1.8,0-2.6l5-6c0.8-1,2.4-1,3,0l5,6c0.6 0.8 0.6 1.8,0,2.6l-5,6ZM38,38c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 4H12V44H42V4Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M4 11.7895L12 10V44L4 11.7895Z"/><path d="M27 18L22 24L27 30L32 24L27 18Z"/><path d="M18 10V14"/><path d="M36 34V38"/>';
    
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

module.exports = Poker;
