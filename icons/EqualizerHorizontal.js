'use strict';

var React = require('react');

function EqualizerHorizontal(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M32,11H6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,24H6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M29,24h13" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M42,37h-26" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,11c0,2.8,2.2,5,5,5s5-2.2,5-5-2.2-5-5-5-5,2.2-5,5Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,24c0,2.8,2.2,5,5,5s5-2.2,5-5-2.2-5-5-5-5,2.2-5,5Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,37c0,2.8,2.2,5,5,5s5-2.2,5-5-2.2-5-5-5-5,2.2-5,5Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M32,11H6"/>   <path d="M19,24H6"/>   <path d="M29,24h13"/>   <path d="M42,37h-26"/>   <path d="M32,11c0,2.8,2.2,5,5,5s5-2.2,5-5-2.2-5-5-5-5,2.2-5,5Z"/>   <path d="M19,24c0,2.8,2.2,5,5,5s5-2.2,5-5-2.2-5-5-5-5,2.2-5,5Z"/>   <path d="M6,37c0,2.8,2.2,5,5,5s5-2.2,5-5-2.2-5-5-5-5,2.2-5,5Z"/>';
    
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

module.exports = EqualizerHorizontal;
