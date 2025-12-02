'use strict';

var React = require('react');

function PositiveDynamics(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M17 33.9502V42.1102" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M9 40V42.0556" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M25 27V42.0714" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M33 18.9614V42.0878" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M41 10.9707V42.0833" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M7 33L34 6" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M23.5 6H34" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17 33.9502V42.1102"/><path d="M9 40V42.0556"/><path d="M25 27V42.0714"/><path d="M33 18.9614V42.0878"/><path d="M41 10.9707V42.0833"/><path d="M7 33L34 6"/><path d="M23.5 6H34"/>';
    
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

module.exports = PositiveDynamics;
