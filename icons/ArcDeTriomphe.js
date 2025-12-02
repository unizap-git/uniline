'use strict';

var React = require('react');

function ArcDeTriomphe(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M8 16V44H18V29C18 25.6863 20.6863 23 24 23C27.3137 23 30 25.6863 30 29V44H40V16H8Z" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><path d="M5 10H43V13C43 14.6569 41.6569 16 40 16H8C6.34315 16 5 14.6569 5 13V10Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><path d="M5 4L43 4" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M8 4V9" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M40 4V9" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M8 28L18 28" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M30 28L40 28" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 16V44H18V29C18 25.6863 20.6863 23 24 23C27.3137 23 30 25.6863 30 29V44H40V16H8Z"/><path d="M5 10H43V13C43 14.6569 41.6569 16 40 16H8C6.34315 16 5 14.6569 5 13V10Z"/><path d="M5 4L43 4"/><path d="M8 4V9"/><path d="M40 4V9"/><path d="M8 28L18 28"/><path d="M30 28L40 28"/>';
    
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

module.exports = ArcDeTriomphe;
