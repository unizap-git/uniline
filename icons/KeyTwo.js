'use strict';

var React = require('react');

function KeyTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<g clip-path="url(#icon-36aaf67d91d71d5)"><circle cx="15" cy="33" r="8" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4"/><path d="M29 16L36 22" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 26L36 8L43 14" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="icon-36aaf67d91d71d5"><rect width="48" height="48" fill="__FILL_COLOR__"/></clipPath></defs>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g clip-path="url(#icon-5a5fc35d91d71d5)"><circle cx="15" cy="33" r="8"/><path d="M29 16L36 22"/><path d="M20 26L36 8L43 14"/></g><defs><clipPath id="icon-5a5fc35d91d71d5"><rect width="48" height="48"/></clipPath></defs>';
    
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

module.exports = KeyTwo;
