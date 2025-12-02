'use strict';

var React = require('react');

function BankCard(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M44,18H4c-1.2,0-2-0.8-2-2v22c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4v-22c0,1.2-0.8,2-2,2ZM36,34h-9c-1.2,0-2-0.8-2-2s0.8-2,2-2h9c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,6H6c-2.2,0-4,1.8-4,4v6c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2v-6c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M44,10v16" fill="none"/>   <path d="M4,10v16" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 10C4 8.89543 4.89543 8 6 8H42C43.1046 8 44 8.89543 44 10V38C44 39.1046 43.1046 40 42 40H6C4.89543 40 4 39.1046 4 38V10Z"/><path d="M4 16H44"/><path d="M27 32H36"/><path d="M44 10V26"/><path d="M4 10V26"/>';
    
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

module.exports = BankCard;
