'use strict';

var React = require('react');

function ExpandRight(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36,8H11c-1.2,0-2-0.8-2-2s0.8-2,2-2h25c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M36,44H11c-1.2,0-2-0.8-2-2s0.8-2,2-2h25c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M16,42V6c0-1.2 0.8-2,2-2h-9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h9c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M39,4h-21c1.2,0,2,0.8,2,2v36c0,1.2-0.8,2-2,2h21c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM33.4,26.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-4-4c-0.8-0.8-0.8-2,0-2.8l4-4c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-2.6,2.6,2.6,2.6Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M18 6V42"/><path d="M11 6H36"/><path d="M11 42H36"/><path d="M32 20L28 24L32 28"/>';
    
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

module.exports = ExpandRight;
