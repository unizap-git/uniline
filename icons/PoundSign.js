'use strict';

var React = require('react');

function PoundSign(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M36 17L12 17" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M36 31L12 31" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M17 36L17 12" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M31 36L31 12" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M36 17L12 17"/><path d="M36 31L12 31"/><path d="M17 36L17 12"/><path d="M31 36L31 12"/>';
    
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

module.exports = PoundSign;
