'use strict';

var React = require('react');

function BookmarkThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M7,30v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M41,30v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M41,4h-16c1.2,0,2,0.8,2,2v20c0,0.8-0.4 1.4-1.2 1.8-0.2,0-0.6,0-0.8,0-0.4,0-0.8,0-1.2-0.4l-3.8-3-3.8,3c-0.6 0.4-1.4 0.6-2.2 0.2-0.6-0.4-1.2-1-1.2-1.8V6c0-1.2 0.8-2,2-2h-5c-2.8,0-5,2.2-5,5v25c0-1.2 0.8-2,2-2h34c1.2,0,2,0.8,2,2V6c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>     <path d="M41,36H7c-1.2,0-2-0.8-2-2v5c0,2.8,2.2,5,5,5h31c1.2,0,2-0.8,2-2v-8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M11,6h18" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 9C7 7.34315 8.34315 6 10 6H41V42H10C8.34315 42 7 40.6569 7 39V9Z"/><path d="M7 34L41 34"/><path d="M7 30V38"/><path d="M41 30V38"/><path d="M15 6H25V26L20 22L15 26V6Z"/><path d="M11 6L29 6"/>';
    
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

module.exports = BookmarkThree;
