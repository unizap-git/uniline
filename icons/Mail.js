'use strict';

var React = require('react');

function Mail(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M5.2,7.4l18.8,14,18.8-14c0.4-0.4 0.8-0.4 1.4-0.4,0,0,0,0,0,0H4s0,0,0,0c0.4,0,1,0,1.4 0.4Z" fill="__FILL_COLOR__"/>     <path d="M45.4,7.8c0,0,0,0-0.4-0.2,0,0,0.2,0,0.4 0.2Z" fill="__FILL_COLOR__"/>     <path d="M44.6,7.2c0,0,0.2,0,0.4,0,0,0-0.2,0-0.4,0Z" fill="__FILL_COLOR__"/>     <path d="M2.8,7.4c0,0-0.2,0-0.4 0.2,0,0,0,0,0.4-0.2Z" fill="__FILL_COLOR__"/>     <path d="M45.8,8.4c0,0,0-0.2,0-0.4,0,0,0,0.2,0,0.4Z" fill="__FILL_COLOR__"/>     <path d="M3.2,7.2c0,0,0.2,0,0.4,0,0,0-0.2,0-0.4,0Z" fill="__FILL_COLOR__"/>     <path d="M2.2,8.4c0,0,0-0.2,0-0.4,0,0,0,0.2,0,0.4Z" fill="__FILL_COLOR__"/>     <path d="M46,8.8c0,0.6,0,1.4-0.8 1.8l-20,15c-0.4 0.2-0.8 0.4-1.2 0.4s-0.8,0-1.2-0.4L2.8,10.6c-0.6-0.4-0.8-1.2-0.8-1.8,0,0,0,0,0,0.2v30c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V9s0,0,0-0.2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M4,26c-1.2,0-2-0.8-2-2v-15c0-1.2 0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2H6v13c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,26c-1.2,0-2-0.8-2-2v-13h-18c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2v15c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 39H44V24V9H24H4V24V39Z"/><path d="M4 9L24 24L44 9"/><path d="M24 9H4V24"/><path d="M44 24V9H24"/>';
    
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

module.exports = Mail;
