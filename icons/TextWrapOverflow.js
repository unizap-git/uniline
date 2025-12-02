'use strict';

var React = require('react');

function TextWrapOverflow(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M8 10V38" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M24 4V16" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M16 24H42" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M37.0561 19.0113L42.0929 24.0255L37.0561 29.123" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 32V44" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 10V38"/><path d="M24 4V16"/><path d="M16 24H42"/><path d="M37.0561 19.0113L42.0929 24.0255L37.0561 29.123"/><path d="M24 32V44"/>';
    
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

module.exports = TextWrapOverflow;
