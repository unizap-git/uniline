'use strict';

var React = require('react');

function Currency(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M9,14s7.6-11.6,20.4-7c13,4.6,12.4,17.6,12.4,17.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M39,34s-6,11-19.6,7.6S6,24,6,24" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M42,8v16" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,24v16" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M30.4,16h-12.4M30.4,22.2h-12.4M24.4,34.4l-6.2-6.2h3c3.4,0,6.2-2.8,6.2-6.2s-2.8-6.2-6.2-6.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8.9,13.9s7.6-11.6,20.7-7.1c13.1,4.5,12.6,17.6,12.6,17.6"/>   <path d="M39.1,34s-6,11.1-19.7,7.6S5.9,24,5.9,24"/>   <path d="M42.1,7.8v16.1"/>   <path d="M5.9,24v16.1"/>   <path d="M30.6,16.1h-11.5M30.6,21.8h-11.5M24.9,33.1l-5.7-5.7h2.8c3.1,0,5.7-2.6,5.7-5.7s-2.6-5.7-5.7-5.7"/>';
    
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

module.exports = Currency;
