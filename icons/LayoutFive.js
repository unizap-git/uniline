'use strict';

var React = require('react');

function LayoutFive(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6,21c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,21c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M42,32h-23v10c0,1.2-0.8,2-2,2h22c2.8,0,5-2.2,5-5v-9c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,18h-23v10h23c1.2,0,2,0.8,2,2v-14c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M15,42v-24H6c-1.2,0-2-0.8-2-2v23c0,2.8,2.2,5,5,5h8c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M39,4H9c-2.8,0-5,2.2-5,5v7c0-1.2 0.8-2,2-2h36c1.2,0,2,0.8,2,2v-7c0-2.8-2.2-5-5-5Z" fill="__FILL_COLOR__"/>   </g>   <path d="M20,44h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,35c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M6 16H42"/><path d="M6 13V19"/><path d="M42 13V19"/><path d="M17 30L42 30"/><path d="M17 16V42"/><path d="M14 42H20"/><path d="M42 27V33"/>';
    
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

module.exports = LayoutFive;
