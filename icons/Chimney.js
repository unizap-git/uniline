'use strict';

var React = require('react');

function Chimney(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M4,44h40" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M13,14h22" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M13,32h22c0.6,0,1.2 0.2 1.6 0.8l-2.6-19c0-1-1-1.8-2-1.8h-16c-1,0-1.8 0.8-2,1.8l-2.6,19c0.4-0.4 0.8-0.8 1.6-0.8ZM15,22h18c1.2,0,2,0.8,2,2s-0.8,2-2,2H15c-1.2,0-2-0.8-2-2s0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M36.8,34.8c-0.4 0.6-1 1.2-1.8 1.2H13c-0.8,0-1.4-0.4-1.8-1.2l-1.2,8.8c0,0.6,0,1.2 0.4 1.6 0.4 0.4 1 0.6 1.6 0.6h24c0.6,0,1.2-0.2 1.6-0.6 0.4-0.4 0.6-1 0.4-1.6l-1.2-8.8Z" fill="__FILL_COLOR__"/>   </g>   <path d="M32,14l4,30" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M16,14l-4,30" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,8l0.8-0.8c0.8-0.8 1.8-1.2,2.8-1.2h0.6c1,0,2-0.4,2.8-1.2l0.8-0.8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 44H44"/><path d="M13 14H35"/><path d="M16 14H24H32L36 44H12L16 14Z"/><path d="M15 24H33"/><path d="M13 34L35 34"/><path d="M32 14L36 44"/><path d="M16 14L12 44"/><path d="M24 8L24.8284 7.17157C25.5786 6.42143 26.596 6 27.6569 6H28.3431C29.404 6 30.4214 5.57857 31.1716 4.82843L32 4"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Chimney;
