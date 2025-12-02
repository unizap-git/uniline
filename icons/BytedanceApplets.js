'use strict';

var React = require('react');

function BytedanceApplets(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M24 4V23L8 36" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M24 23L40 36" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M31 20L40 14" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M17 20L8 14" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M24 31V43" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 4V23L8 36"/><path d="M24 23L40 36"/><path d="M31 20L40 14"/><path d="M17 20L8 14"/><path d="M24 31V43"/>';
    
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

module.exports = BytedanceApplets;
