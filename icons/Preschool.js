'use strict';

var React = require('react');

function Preschool(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,39H4c-1.2,0-2,0.8-2,2s0.8,2,2,2h40c1.2,0,2-0.8,2-2s-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   <path d="M41,5H7c-2.2,0-4,1.8-4,4v24c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4V9c0-2.2-1.8-4-4-4ZM16,28c0,1.2-0.8,2-2,2s-2-0.8-2-2v-14c0-1.2 0.8-2,2-2s2,0.8,2,2v14ZM28,23h-2v2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,28c0,1.2-0.8,2-2,2s-2-0.8-2-2v-14c0-1.2 0.8-2,2-2s2,0.8,2,2v14Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 35H41C42.1046 35 43 34.1046 43 33V9C43 7.89543 42.1046 7 41 7H7C5.89543 7 5 7.89543 5 9V33C5 34.1046 5.89543 35 7 35Z"/><path d="M14 14V28"/><path d="M34 14V28"/><path d="M24 17V25"/><path d="M20 21H28"/><path d="M4 41L44 41"/>';
    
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

module.exports = Preschool;
