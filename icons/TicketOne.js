'use strict';

var React = require('react');

function TicketOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,6h-21c-1,0-1.8 0.6-2,1.6,0,0-0.8,3.4-4,3.4s-4-3-4-3.4c0-1-1-1.6-2-1.6h-7c-1.2,0-2,0.8-2,2v32c0,1.2 0.8,2,2,2h7c1,0,1.8-0.6,2-1.6,0,0,0.8-3.4,4-3.4s4,3,4,3.4c0,1 1 1.6,2,1.6h21c1.2,0,2-0.8,2-2V8c0-1.2-0.8-2-2-2ZM19,29c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2ZM19,21c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2ZM36,29h-11c-1.2,0-2-0.8-2-2s0.8-2,2-2h11c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,23h-11c-1.2,0-2-0.8-2-2s0.8-2,2-2h11c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 8H11C11 8 12 13 17 13C22 13 23 8 23 8H44V40H23C23 40 22 35 17 35C12 35 11 40 11 40H4V8Z"/><path d="M17 19V21"/><path d="M17 27L17 29"/><path d="M25 21H36"/><path d="M25 27H36"/>';
    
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

module.exports = TicketOne;
