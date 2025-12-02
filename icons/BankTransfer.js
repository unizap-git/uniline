'use strict';

var React = require('react');

function BankTransfer(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,25c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,25c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M44,22H4c-1.2,0-2-0.8-2-2v16c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4v-16c0,1.2-0.8,2-2,2ZM37,31h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,8H6c-2.2,0-4,1.8-4,4v8c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2v-8c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="10" width="40" height="28" rx="2"/><path d="M4 20H44"/><path d="M4 17V23"/><path d="M44 17V23"/><path d="M29 29L37 29"/>';
    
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

module.exports = BankTransfer;
