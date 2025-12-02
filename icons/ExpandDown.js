'use strict';

var React = require('react');

function ExpandDown(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M42,34H6c-1.2,0-2-0.8-2-2v6c0,3.4,2.6,6,6,6h28c3.4,0,6-2.6,6-6v-6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M38,4H10c-3.4,0-6,2.6-6,6v22c0-1.2 0.8-2,2-2h36c1.2,0,2,0.8,2,2V10c0-3.4-2.6-6-6-6ZM29.4,17.4l-4,4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-4-4c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.6,2.6,2.6-2.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   </g>   <path d="M6,40c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,40c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 10C6 7.79086 7.79086 6 10 6H38C40.2091 6 42 7.79086 42 10V38C42 40.2091 40.2091 42 38 42H10C7.79086 42 6 40.2091 6 38V10Z"/><path d="M6 32H42"/><path d="M20 16L24 20L28 16"/><path d="M6 26V38"/><path d="M42 26V38"/>';
    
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

module.exports = ExpandDown;
