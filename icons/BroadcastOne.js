'use strict';

var React = require('react');

function BroadcastOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M24 15C26.7614 15 29 12.7614 29 10C29 7.23858 26.7614 5 24 5C21.2386 5 19 7.23858 19 10C19 12.7614 21.2386 15 24 15Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4"/><path d="M24 15V23" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M30 23V33" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M18 23V33" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M7 33V23L41 23.0128V33" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M41 41V42" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M7 41V42" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M18 41V42" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M30 41V42" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 15C26.7614 15 29 12.7614 29 10C29 7.23858 26.7614 5 24 5C21.2386 5 19 7.23858 19 10C19 12.7614 21.2386 15 24 15Z"/><path d="M24 15V23"/><path d="M30 23V33"/><path d="M18 23V33"/><path d="M7 33V23L41 23.0128V33"/><path d="M41 41V42"/><path d="M7 41V42"/><path d="M18 41V42"/><path d="M30 41V42"/>';
    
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

module.exports = BroadcastOne;
