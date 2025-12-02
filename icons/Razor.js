'use strict';

var React = require('react');

function Razor(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38,7h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M32,25v-4h-16v4c0,1.2-0.8,2-2,2h20c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M12,25v-4h-7c-1.2,0-2-0.8-2-2v4c0,2.2 1.8,4,4,4h7c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M5,9h7v-4c0-1.2 0.8-2,2-2h-7c-2.2,0-4,1.8-4,4v4c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M16,5v4h16v-4c0-1.2 0.8-2,2-2H14c1.2,0,2,0.8,2,2Z" fill="__FILL_COLOR__"/>     <path d="M5,17h7v-4h-7c-1.2,0-2-0.8-2-2v8c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <rect x="16" y="13" width="16" height="4" fill="__FILL_COLOR__"/>     <path d="M41,3h-7c1.2,0,2,0.8,2,2v4h7c1.2,0,2,0.8,2,2v-4c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M43,21h-7v4c0,1.2-0.8,2-2,2h7c2.2,0,4-1.8,4-4v-4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M43,13h-7v4h7c1.2,0,2,0.8,2,2v-8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M5,23c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M43,23c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M18,7h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M38,27h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M18,27h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M24,35c-5.6,0-10-4.4-10-10s0.8-2,2-2,2,0.8,2,2c0,3.4,2.6,6,6,6s6-2.6,6-6,0.8-2,2-2,2,0.8,2,2c0,5.6-4.4,10-10,10Z" fill="__FILL_COLOR__"/>   <path d="M27,46c-1.2,0-2-0.8-2-2v-7c0,0,0-0.2,0-0.4l1-5c0.2-1 1.2-1.8,2.4-1.6 1 0.2 1.8 1.2 1.6,2.4l-1,4.8v6.8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M21,46c-1.2,0-2-0.8-2-2v-6.8l-1-4.8c-0.2-1 0.4-2.2 1.6-2.4 1-0.2,2.2 0.4,2.4 1.6l1,5c0,0,0,0.2,0,0.4v7c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="5" width="38" height="20" rx="2"/><path d="M14 5V25"/><path d="M34 5V25"/><path d="M30 5H38"/><path d="M5 11L43 11"/><path d="M5 19L43 19"/><path d="M5 21V9"/><path d="M43 21V9"/><path d="M10 5H18"/><path d="M30 25H38"/><path d="M10 25H18"/><path d="M32 25C32 29.4183 28.4183 33 24 33C19.5817 33 16 29.4183 16 25"/><path d="M28 32L27 37V44"/><path d="M20 32L21 37V44"/>';
    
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

module.exports = Razor;
