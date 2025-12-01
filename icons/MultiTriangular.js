'use strict';

var React = require('react');

function MultiTriangular(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24 6L4 41H44L24 6Z" fill="__FILL_COLOR__"/><path d="M39 32.25L34 41" fill="__FILL_COLOR__"/><path d="M29 14.75L14 41" fill="__FILL_COLOR__"/><path d="M34 23.5L24 41" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24 6L4 41H44L24 6Z"/><path d="M39 32.25L34 41"/><path d="M29 14.75L14 41"/><path d="M34 23.5L24 41"/>';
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

module.exports = MultiTriangular;
