'use strict';

var React = require('react');

function FreezeLine(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M40 6H8C6.89543 6 6 6.89543 6 8V40C6 41.1046 6.89543 42 8 42H40C41.1046 42 42 41.1046 42 40V8C42 6.89543 41.1046 6 40 6Z" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><path d="M6 19.0586H42" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M16.1231 6L6 15" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M42 10.0068L32 19" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M26.123 6L11.9233 18.6242" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M36.123 6L21.9233 18.6242" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M40 6H8C6.89543 6 6 6.89543 6 8V40C6 41.1046 6.89543 42 8 42H40C41.1046 42 42 41.1046 42 40V8C42 6.89543 41.1046 6 40 6Z"/><path d="M6 19.0586H42"/><path d="M16.1231 6L6 15"/><path d="M42 10.0068L32 19"/><path d="M26.123 6L11.9233 18.6242"/><path d="M36.123 6L21.9233 18.6242"/>';
    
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

module.exports = FreezeLine;
