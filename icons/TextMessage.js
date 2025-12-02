'use strict';

var React = require('react');

function TextMessage(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<polygon points="27.2 22 30.8 22 29 18.4 27.2 22" fill="__FILL_COLOR__"/>   <path d="M44,5H4c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h14.2l4.4,4.4c0.4 0.4 1 0.6 1.4 0.6s1,0,1.4-0.6l4.4-4.4h14.2c1.2,0,2-0.8,2-2V7c0-1.2-0.8-2-2-2ZM16,26h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM14,18c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2h-6ZM36.8,29.8c-0.2,0-0.6 0.2-0.8 0.2-0.8,0-1.4-0.4-1.8-1.2l-1.4-2.8h-7.6l-1.4,2.8c-0.4 0.8-1 1.2-1.8 1.2s-0.6,0-0.8-0.2c-1-0.4-1.4-1.6-0.8-2.6l7-14s0,0,0,0c0,0,0-0.2 0.2-0.4s0.2,0,0.4-0.2c0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2,0,0.4,0,0,0,0.2,0,0.4,0,0,0,0.2,0,0.4,0,0,0,0.2,0,0.4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2,0,0.4 0.2,0,0,0,0.2 0.2 0.4,0,0,0,0,0,0l7,14c0.4 1,0,2.2-0.8,2.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 7H4V37H19L24 42L29 37H44V7Z"/><path d="M14 16H20"/><path d="M14 24H16"/><path d="M29 14L36 28"/><path d="M28.9998 13.9998L21.9998 27.9998"/><path d="M24 24H34"/>';
    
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

module.exports = TextMessage;
