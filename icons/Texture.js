'use strict';

var React = require('react');

function Texture(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12 6L6 12" fill="__FILL_COLOR__"/><path d="M42 36L36 42" fill="__FILL_COLOR__"/><path d="M22 6L6 22" fill="__FILL_COLOR__"/><path d="M32 6L6 32" fill="__FILL_COLOR__"/><path d="M42 6L6 42" fill="__FILL_COLOR__"/><path d="M42 16L16 42" fill="__FILL_COLOR__"/><path d="M42 26L26 42" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M12 6L6 12"/><path d="M42 36L36 42"/><path d="M22 6L6 22"/><path d="M32 6L6 32"/><path d="M42 6L6 42"/><path d="M42 16L16 42"/><path d="M42 26L26 42"/>';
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

module.exports = Texture;
