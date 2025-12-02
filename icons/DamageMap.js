'use strict';

var React = require('react');

function DamageMap(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,6h-3c-0.6,0-1.2 0.4-1.6 0.8l-4,6c-0.4 0.6-0.4 1.4,0,2.2l1.8,3-7,3c-0.8 0.4-1.2 1.2-1.2,2l0.8,6.2-5.4 1.6c-1 0.4-1.6 1.4-1.4,2.4l2,7c0.2 0.8 1 1.4,2,1.4h17c2.2,0,4-1.8,4-4V10c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   <path d="M31.8,7c-0.4-0.6-1-1-1.8-1H7c-2.2,0-4,1.8-4,4v28c0,2.2 1.8,4,4,4h11c0.6,0,1.2-0.2 1.6-0.8 0.4-0.4 0.6-1.2 0.4-1.8l-2.4-9,5.2-1.4c1-0.2 1.6-1.2 1.4-2.2l-0.8-5.6,6.8-3.4c0.6-0.2 0.8-0.8 1-1.2,0-0.6,0-1.2-0.2-1.6l-1.2-2,2.4-4c0.4-0.6 0.4-1.4,0-2ZM14.4,20c-2,0-3.6-1.6-3.6-3.6s1.6-3.6,3.6-3.6,3.6 1.6,3.6,3.6-1.6,3.6-3.6,3.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 10V38C5 39.1046 5.89543 40 7 40H14H18L15 29L22 27L21 20L29 16L27 13L30 8H7C5.89543 8 5 8.89543 5 10Z"/><path d="M43 38V10C43 8.89543 42.1046 8 41 8H38L34 14L37 19L28 23L29 31L22 33L24 40H41C42.1046 40 43 39.1046 43 38Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.5 18C15.3284 18 16 17.3284 16 16.5C16 15.6716 15.3284 15 14.5 15C13.6716 15 13 15.6716 13 16.5C13 17.3284 13.6716 18 14.5 18Z"/>';
    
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

module.exports = DamageMap;
