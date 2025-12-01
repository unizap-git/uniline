'use strict';

var React = require('react');

function ChafingDishOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6 18H42V24C42 27.3137 39.3137 30 36 30H12C8.68629 30 6 27.3137 6 24V18Z" fill="__FILL_COLOR__"/><path d="M40 42H8"/><path d="M13 42L16 30"/><path d="M35 42L32 30"/><path d="M30 18L27 4H21L18 18"/><path d="M36 11H40"/><path d="M8 11H12"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M6 18H42V24C42 27.3137 39.3137 30 36 30H12C8.68629 30 6 27.3137 6 24V18Z"/><path d="M40 42H8"/><path d="M13 42L16 30"/><path d="M35 42L32 30"/><path d="M30 18L27 4H21L18 18"/><path d="M36 11H40"/><path d="M8 11H12"/>';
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

module.exports = ChafingDishOne;
