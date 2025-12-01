'use strict';

var React = require('react');

function CornerDownRight(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M32 18L40 26L32 34" fill="__FILL_COLOR__"/><path d="M8 10V23C8 24.6569 9.34315 26 11 26H40" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M32 18L40 26L32 34"/><path d="M8 10V23C8 24.6569 9.34315 26 11 26H40"/>';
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

module.exports = CornerDownRight;
