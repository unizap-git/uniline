'use strict';

var React = require('react');

function Hotel(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,4h40" fill="none"/>   <path d="M4,44h40" fill="none"/>   <g>     <path d="M28.4,30c-0.8-1.2-2.6-2-4.4-2s-3.4 0.8-4.4,2h8.6Z" fill="__FILL_COLOR__"/>     <path d="M38,2H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h10c-1.2,0-2-0.8-2-2v-10c-0.8,0-1.8-0.4-2.2-1-0.6-0.6-0.8-1.4-0.6-2.4 0.8-3.8,4.4-6.6,8.8-6.6s8.2,2.8,8.8,6.6c0,0.8,0,1.6-0.6,2.4-0.6 0.6-1.4 1-2.2 1v10c0,1.2-0.8,2-2,2h10c2.2,0,4-1.8,4-4V6c0-2.2-1.8-4-4-4ZM17,20h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM17,14h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM25,20h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM25,14h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM33,20h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM33,14h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <rect x="22" y="34" width="4" height="8" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 4H44"/><rect x="8" y="4" width="32" height="40" rx="2"/><path d="M20 32H28V44H20V32Z"/><path d="M15 12L17 12"/><path d="M15 18L17 18"/><path d="M23 12L25 12"/><path d="M23 18L25 18"/><path d="M31 12L33 12"/><path d="M31 18L33 18"/><path d="M4 44H44"/><path d="M28 32H30C30.5523 32 31.0098 31.548 30.9044 31.0058C30.3517 28.1653 27.4709 26 24 26C20.5291 26 17.6483 28.1653 17.0956 31.0058C16.9902 31.548 17.4477 32 18 32H20"/>';
    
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

module.exports = Hotel;
