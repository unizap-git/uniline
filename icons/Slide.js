'use strict';

var React = require('react');

function Slide(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M16,41.6l8-8,8,8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M41,3.6H7c-1.2,0-2,0.8-2,2v28c0,1.2 0.8,2,2,2h34c1.2,0,2-0.8,2-2V5.6c0-1.2-0.8-2-2-2ZM35.4,15l-10,10c-0.8 0.8-2,0.8-2.8,0l-3-3-4.2,4.2c-0.4 0.4-0.8 0.6-1.4 0.6s-1-0.2-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l5.6-5.6c0.8-0.8,2-0.8,2.8,0l3,3,8.6-8.6c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M4,5.6h40" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 5.5H7V33.5H41V5.5Z"/><path d="M16 41.5L24 33.5L32 41.5"/><path d="M13.9239 24.6628L19.5664 19.155L24.0083 23.4999L33.9669 13.5208"/><path d="M4 5.5H44"/>';
    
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

module.exports = Slide;
