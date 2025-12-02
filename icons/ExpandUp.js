'use strict';

var React = require('react');

function ExpandUp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M39,4H9c-2.8,0-5,2.2-5,5v7c0-1.2 0.8-2,2-2h36c1.2,0,2,0.8,2,2v-7c0-2.8-2.2-5-5-5Z" fill="__FILL_COLOR__"/>     <path d="M42,18H6c-1.2,0-2-0.8-2-2v23c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5v-23c0,1.2-0.8,2-2,2ZM29.4,33.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-2.6-2.6-2.6,2.6c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8l4-4c0.8-0.8,2-0.8,2.8,0l4,4c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   </g>   <path d="M6,24c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,24c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M6 16H42"/><path d="M20 32L24 28L28 32"/><path d="M6 10V22"/><path d="M42 10V22"/>';
    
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

module.exports = ExpandUp;
