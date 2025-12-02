'use strict';

var React = require('react');

function TowerOfBabel(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M20 14.5V4L28 4.00002V13.5" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><path d="M14 25V15.4619L34 13V23" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><path d="M11 35V26L37 23V32" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><path d="M40 44H8V36L40 32V44Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M20 14.5V4L28 4.00002V13.5"/><path d="M14 25V15.4619L34 13V23"/><path d="M11 35V26L37 23V32"/><path d="M40 44H8V36L40 32V44Z"/>';
    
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

module.exports = TowerOfBabel;
