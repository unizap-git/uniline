'use strict';

var React = require('react');

function Rings(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M13 43C17.42 43 21 39.42 21 35C21 30.58 17.42 27 13 27C8.58 27 5 30.58 5 35C5 39.42 8.58 43 13 43Z" fill="__FILL_COLOR__" stroke-miterlimit="2"/><path d="M35 43C39.42 43 43 39.42 43 35C43 30.58 39.42 27 35 27C30.58 27 27 30.58 27 35C27 39.42 30.58 43 35 43Z" fill="__FILL_COLOR__" stroke-miterlimit="2"/><path d="M6 5H42" stroke-miterlimit="2"/><path d="M13 27V5" stroke-miterlimit="2"/><path d="M35 27V5" stroke-miterlimit="2"/><path d="M9 19H17" stroke-miterlimit="2"/><path d="M31 19H39" stroke-miterlimit="2"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M13 43C17.42 43 21 39.42 21 35C21 30.58 17.42 27 13 27C8.58 27 5 30.58 5 35C5 39.42 8.58 43 13 43Z" stroke-miterlimit="2"/><path d="M35 43C39.42 43 43 39.42 43 35C43 30.58 39.42 27 35 27C30.58 27 27 30.58 27 35C27 39.42 30.58 43 35 43Z" stroke-miterlimit="2"/><path d="M6 5H42" stroke-miterlimit="2"/><path d="M13 27V5" stroke-miterlimit="2"/><path d="M35 27V5" stroke-miterlimit="2"/><path d="M9 19H17" stroke-miterlimit="2"/><path d="M31 19H39" stroke-miterlimit="2"/>';
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: fill ? undefined : 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: fill ? undefined : 'round',
    strokeLinejoin: fill ? undefined : 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Rings;
