'use strict';

var React = require('react');

function CalendarThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17,4v8" fill="none"/>   <path d="M31,4v8" fill="none"/>   <g>     <path d="M29,44v-10h-10v10c0,1.2-0.8,2-2,2h14c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M44,34h-11v10c0,1.2-0.8,2-2,2h11c2.2,0,4-1.8,4-4v-10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M4,30h11v-8H4c-1.2,0-2-0.8-2-2v12c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M15,44v-10H4c-1.2,0-2-0.8-2-2v10c0,2.2 1.8,4,4,4h11c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M42,6H6c-2.2,0-4,1.8-4,4v10c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2v-10c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M44,22h-11v8h11c1.2,0,2,0.8,2,2v-12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <rect x="19" y="22" width="10" height="8" fill="__FILL_COLOR__"/>   </g>   <path d="M44,41c-1.2,0-2-0.8-2-2V13c0-1.2 0.8-2,2-2s2,0.8,2,2v26c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M4,41c-1.2,0-2-0.8-2-2V13c0-1.2 0.8-2,2-2s2,0.8,2,2v26c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M34,46H14c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="36" rx="2"/><path d="M4 20H44"/><path d="M4 32H44"/><path d="M17 4V12"/><path d="M31 4V12"/><path d="M17 20V44"/><path d="M31 20V44"/><path d="M44 13V39"/><path d="M4 13L4 39"/><path d="M14 44H34"/>';
    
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

module.exports = CalendarThree;
