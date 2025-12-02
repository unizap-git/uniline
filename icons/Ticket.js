'use strict';

var React = require('react');

function Ticket(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M9,16l25-10,4,10" fill="none"/>   <path d="M44,24c1.2,0,2-0.8,2-2v-6c0-1.2-0.8-2-2-2H4c-1.2,0-2,0.8-2,2v6c0,1.2 0.8,2,2,2,1.8,0,4,1,4,4s-2.2,4-4,4-2,0.8-2,2v6c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-6c0-1.2-0.8-2-2-2-1.8,0-4-2-4-4.4s2.4-3.6,4-3.6ZM17,23.4h6c1.2,0,2,0.8,2,2s-0.8,2-2,2h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM31,33.4h-14c-1.2,0-2-0.8-2-2s0.8-2,2-2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9.00013 16.0001L34 6.00008L38.0004 16.0001"/><path d="M4 16H44V22C41 22 38 24 38 27.5C38 31 41 34 44 34V40H4V34C7.00016 34 10 32 10 28C10 24 7 22 4 22V16Z"/><path d="M17 25.3848H23"/><path d="M17 31.3848H31"/>';
    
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

module.exports = Ticket;
