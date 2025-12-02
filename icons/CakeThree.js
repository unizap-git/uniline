'use strict';

var React = require('react');

function CakeThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M6,36h36" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,42h36" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M39,23h-4v6c0,1.2-0.8,2-2,2h-6c-1.2,0-2-0.8-2-2v-6h-2v3c0,1.2-0.8,2-2,2h-6c-1.2,0-2-0.8-2-2v-3h-4c-1.2,0-2-0.8-2-2v13c0,2.2 1.8,4,4,4h26c2.2,0,4-1.8,4-4v-13c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M37,12H11c-2.2,0-4,1.8-4,4v5c0-1.2 0.8-2,2-2h6c1.2,0,2,0.8,2,2v3h2v-3c0-1.2 0.8-2,2-2h6c1.2,0,2,0.8,2,2v6h2v-6c0-1.2 0.8-2,2-2h6c1.2,0,2,0.8,2,2v-5c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M9,25c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M39,25c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M33,14v-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,14V4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M15,14v-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 34V16C39 14.8954 38.1046 14 37 14H34.3125H26.3438H11C9.89543 14 9 14.8954 9 16V34C9 35.1046 9.89543 36 11 36H37C38.1046 36 39 35.1046 39 34Z"/><path d="M6 36H42"/><path d="M6 42H42"/><path d="M9 21H15V26H21V21H27V29H33V21H39"/><path d="M9 23V19"/><path d="M39 23V19"/><path d="M33 14V8"/><path d="M24 14L24 4"/><path d="M15 14L15 8"/>';
    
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

module.exports = CakeThree;
