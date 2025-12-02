'use strict';

var React = require('react');

function TicketsOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M9,16l23-11,5,11" fill="none"/>   <path d="M41,14H7c-2.2,0-4,1.8-4,4v22c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4v-22c0-2.2-1.8-4-4-4ZM13,37c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM13,31c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM13,25c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM37.4,24.4l-11,12c-0.4 0.4-1 0.6-1.4 0.6h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h3.2l1.8-2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h5.6l5-5.4c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="42" width="26" height="38" rx="2" transform="rotate(-90 5 42)"/><path d="M9.00002 16L32 4.99999L37 16"/><circle cx="13" cy="23" r="2"/><circle cx="13" cy="29" r="2"/><circle cx="13" cy="35" r="2"/><path d="M21 35H25L36 23"/><path d="M24 29H30"/>';
    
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

module.exports = TicketsOne;
