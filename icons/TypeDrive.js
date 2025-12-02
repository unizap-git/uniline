'use strict';

var React = require('react');

function TypeDrive(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,40H9c-1.2,0-2-0.8-2-2s0.8-2,2-2h30c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <circle cx="15" cy="21" r="2" fill="__FILL_COLOR__"/>     <circle cx="33" cy="21" r="2" fill="__FILL_COLOR__"/>     <path d="M20.6,23h6.8c-0.2-0.6-0.4-1.2-0.4-2s0-1.4 0.4-2h-6.8c0.2 0.6 0.4 1.2 0.4,2s0,1.4-0.4,2Z" fill="__FILL_COLOR__"/>     <polygon points="16.8 34 14.8 36 32.6 36 30.2 34 16.8 34" fill="__FILL_COLOR__"/>     <path d="M42,8H6c-2.2,0-4,1.8-4,4v24c0,2.2 1.8,4,4,4h4c-0.8,0-1.6-0.4-1.8-1.2s0-1.6 0.4-2.2l5.4-5.4c0.8-0.8 1.8-1.2,2.8-1.2h13.4c1,0,1.8 0.4,2.6 1l6.4,5.6c0.6 0.6 0.8 1.4 0.6,2.2-0.2 0.8-1 1.4-1.8 1.4h4c2.2,0,4-1.8,4-4V12c0-2.2-1.8-4-4-4ZM33,27H15c-3.4,0-6-2.6-6-6s2.6-6,6-6h18c3.4,0,6,2.6,6,6s-2.6,6-6,6Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 12C4 10.8954 4.89543 10 6 10H42C43.1046 10 44 10.8954 44 12V36C44 37.1046 43.1046 38 42 38H6C4.89543 38 4 37.1046 4 36V12Z"/><path d="M15.4142 32.5858C15.7893 32.2107 16.298 32 16.8284 32H30.2602C30.7376 32 31.1992 32.1708 31.5617 32.4815L38 38H10L15.4142 32.5858Z"/><path d="M39 38H9"/><circle cx="15" cy="21" r="4"/><circle cx="33" cy="21" r="4"/><path d="M15 25L33 25"/><path d="M15 17L33 17"/>';
    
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

module.exports = TypeDrive;
