'use strict';

var React = require('react');

function ArrowKeys(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,22h-8V4c0-1.2-0.8-2-2-2H14c-1.2,0-2,0.8-2,2v18H4c-1.2,0-2,0.8-2,2v20c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-20c0-1.2-0.8-2-2-2ZM18,36h-3.2l0.6 0.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-4-4c0,0-0.4-0.4-0.4-0.6-0.2-0.4-0.2-1,0-1.6,0-0.2 0.2-0.4 0.4-0.6l4-4c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-0.6 0.6h3.2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM26,18c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3.2l-0.6 0.6c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8l4-4c0,0,0.4-0.4 0.6-0.4 0.4-0.2 1-0.2 1.6,0,0.2,0,0.4 0.2 0.6 0.4l4,4c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-0.6-0.6v3.2ZM39.4,35.4l-4,4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l0.6-0.6h-3.2c-1.2,0-2-0.8-2-2s0.8-2,2-2h3.2l-0.6-0.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l4,4c0,0,0.4 0.4 0.4 0.6 0.2 0.4 0.2 1,0,1.6,0,0.2-0.2 0.4-0.4 0.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14 4H34V24H14V4Z"/><path d="M4 24H24V44H4V24Z"/><path d="M24 24H44V44H24V24Z"/><path d="M24 24H4V44H24V24ZM24 24V44V24ZM24 24H44V44H24V24ZM14 4H34V24H14V4Z"/><path d="M24 10V18"/><path d="M20 14L24 10L28 14"/><path d="M10 34H18"/><path d="M14 38L10 34L14 30"/><path d="M38 34H30"/><path d="M34 30L38 34L34 38"/>';
    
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

module.exports = ArrowKeys;
