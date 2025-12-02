'use strict';

var React = require('react');

function WavesRight(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M24 11V37" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M33 4V44" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M6 11V37" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M42 15V33" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M15 18V30" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 11V37"/><path d="M33 4V44"/><path d="M6 11V37"/><path d="M42 15V33"/><path d="M15 18V30"/>';
    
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

module.exports = WavesRight;
