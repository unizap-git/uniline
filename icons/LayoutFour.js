'use strict';

var React = require('react');

function LayoutFour(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6,33c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,25c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M22,42v-12H6c-1.2,0-2-0.8-2-2v11c0,2.8,2.2,5,5,5h15c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M42,22h-16v20c0,1.2-0.8,2-2,2h15c2.8,0,5-2.2,5-5v-19c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M6,26h16V6c0-1.2 0.8-2,2-2h-15c-2.8,0-5,2.2-5,5v19c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M39,4h-15c1.2,0,2,0.8,2,2v12h16c1.2,0,2,0.8,2,2v-11c0-2.8-2.2-5-5-5Z" fill="__FILL_COLOR__"/>   </g>   <path d="M27,8h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M27,44h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M6 28L24 28"/><path d="M24 20H42"/><path d="M6 25V31"/><path d="M42 17V23"/><path d="M24 42V6"/><path d="M21 6H27"/><path d="M21 42H27"/>';
    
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

module.exports = LayoutFour;
