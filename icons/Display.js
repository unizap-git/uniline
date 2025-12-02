'use strict';

var React = require('react');

function Display(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40,4H8c-2.2,0-4,1.8-4,4v16c0,2.2 1.8,4,4,4h14v8h-9.2c-0.6,0-1.2 0.2-1.6 0.8l-4.8,6c-0.6 0.8-0.6,2.2 0.2,2.8 0.4 0.4 0.8 0.4 1.2 0.4s1.2-0.2 1.6-0.8l4.2-5.2h8.2v4c0,1.2 0.8,2,2,2s2-0.8,2-2v-4h7.8l4.8,5.4c0.8 0.8,2,1,2.8,0,0.8-0.8 1-2,0-2.8l-5.4-6c-0.4-0.4-1-0.6-1.4-0.6h-8.6v-8h14c2.2,0,4-1.8,4-4V8c0-2.2-1.8-4-4-4ZM14,11h8c1.2,0,2,0.8,2,2s-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM34,21H14c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="20" rx="2"/><path d="M14 13L22 13"/><path d="M14 19L34 19"/><path d="M8 44L12.8889 38H34.6667L40 44"/><path d="M24 26L24 44"/>';
    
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

module.exports = Display;
