'use strict';

var React = require('react');

function Diamonds(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <polygon points="29.2 20 18.8 20 24 35.6 29.2 20" fill="__FILL_COLOR__"/>     <path d="M45.8,17.2c0,0.2,0,0.4,0,0.6,0-0.2,0-0.4,0-0.6Z" fill="__FILL_COLOR__"/>     <path d="M45.8,18.8c0-0.2,0-0.4,0-0.8,0,0.2,0,0.4,0,0.8Z" fill="__FILL_COLOR__"/>     <path d="M2,18c0-0.2,0-0.4,0-0.6,0,0.2,0,0.4,0,0.6Z" fill="__FILL_COLOR__"/>     <path d="M4,16h40c0.8,0,1.4 0.4 1.8 1,0,0,0-0.2,0-0.2l-8-10c-0.4-0.4-1-0.8-1.6-0.8H12c-0.6,0-1.2 0.2-1.6 0.8L2.4,16.8s0,0,0,0.2c0.4-0.6 1-1 1.8-1Z" fill="__FILL_COLOR__"/>     <path d="M2,18c0,0.2,0,0.4,0,0.8,0-0.2,0-0.4,0-0.8Z" fill="__FILL_COLOR__"/>     <path d="M25,43.6s0,0-0.4,0c0,0,0.2,0,0.4,0Z" fill="__FILL_COLOR__"/>     <path d="M44,20h-10.6l-7.6,22.6s0,0,0,0c0,0,0,0,0,0.2,0,0,0,0.2-0.2 0.4,0,0,0,0,0,0l20-24s0-0.2,0-0.4c-0.4 0.6-1 1-1.8 1Z" fill="__FILL_COLOR__"/>     <path d="M23.2,43.8c0,0-0.2,0-0.4,0,0,0,0,0,0.4,0Z" fill="__FILL_COLOR__"/>     <path d="M22.4,43s0,0,0-0.2c0,0,0,0,0,0l-7.6-22.6H4c-0.8,0-1.4-0.4-1.8-1,0,0,0,0.2,0,0.4l20,24s0,0,0,0c0,0,0-0.2-0.2-0.4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M8,13l-4,5,20,24,20-24-4-5" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12 8H36L44 18L24 42L4 18L12 8Z"/><path d="M4 18L44 18"/><path d="M24 42L16 18"/><path d="M24 42L32 18"/><path d="M8 13L4 18L24 42L44 18L40 13"/>';
    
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

module.exports = Diamonds;
