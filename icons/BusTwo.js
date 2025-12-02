'use strict';

var React = require('react');

function BusTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16,40h-8v4h8v-4Z" fill="none"/>   <path d="M40,40h-8v4h8v-4Z" fill="none"/>   <g>     <path d="M44,27H4c-1.2,0-2-0.8-2-2v13c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4v-13c0,1.2-0.8,2-2,2ZM12,36h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM29,36h-10c-1.2,0-2-0.8-2-2s0.8-2,2-2h10c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM38,36h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M44,12H4c-1.2,0-2-0.8-2-2v15c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2v-15c0,1.2-0.8,2-2,2ZM27,18h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,2H6c-2.2,0-4,1.8-4,4v4c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2v-4c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M4,16c-1.2,0-2-0.8-2-2V6c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,16c-1.2,0-2-0.8-2-2V6c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M4,31c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,31c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M4 6C4 4.89543 4.89543 4 6 4H42C43.1046 4 44 4.89543 44 6V38C44 39.1046 43.1046 40 42 40H6C4.89543 40 4 39.1046 4 38V6Z"/><path d="M16 40H8V44H16V40Z"/><path d="M40 40H32V44H40V40Z"/><path d="M21 16H27"/><path d="M10 34H12"/><path d="M19 34H29"/><path d="M4 25H44"/><path d="M4 10H44"/><path d="M36 34H38"/><path d="M4 6V14"/><path d="M44 6V14"/><path d="M4 21V29"/><path d="M44 21V29"/>';
    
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

module.exports = BusTwo;
