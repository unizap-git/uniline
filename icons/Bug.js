'use strict';

var React = require('react');

function Bug(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M4,8l6,6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M44,8l-6,6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,27h6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M44,27h-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M7,44l6-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M41,44l-6-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M22,42V14c0-1.2 0.8-2,2-2h-14c-1.2,0-2,0.8-2,2v14c0,5.6,3.4,16,16,16-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M38,12h-14c1.2,0,2,0.8,2,2v28c0,1.2-0.8,2-2,2,12.6,0,16-10.4,16-16v-14c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M24,44c-4.2,0-7.6-1.2-10.4-3.4-0.8-0.8-1-2-0.2-2.8 0.8-0.8,2-1,2.8-0.2,2,1.6,4.6,2.4,7.8,2.4s5.8-0.8,7.8-2.6c0.8-0.8,2.2-0.6,2.8 0.2 0.8 0.8 0.6,2.2-0.2,2.8-2.8,2.2-6.2,3.4-10.4,3.4Z" fill="__FILL_COLOR__"/>   <path d="M32,12.4c0-4.6-3.6-8.4-8-8.4s-8,3.8-8,8.4v1.6h16v-1.6Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 42C36 42 38 31.5324 38 28C38 24.8379 38 20.1712 38 14H10C10 17.4423 10 22.109 10 28C10 31.4506 12 42 24 42Z"/><path d="M4 8L10 14"/><path d="M44 8L38 14"/><path d="M4 27H10"/><path d="M44 27H38"/><path d="M7 44L13 38"/><path d="M41 44L35 38"/><path d="M24 42V14"/><path d="M14.9204 39.0407C17.0024 40.783 19.9244 41.9998 23.9999 41.9998C28.1112 41.9998 31.0487 40.7712 33.1341 39.0137"/><path d="M32 12.3333C32 7.73096 28.4183 4 24 4C19.5817 4 16 7.73096 16 12.3333V14H32V12.3333Z"/>';
    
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

module.exports = Bug;
