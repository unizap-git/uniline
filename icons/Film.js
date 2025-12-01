'use strict';

var React = require('react');

function Film(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3" fill="__FILL_COLOR__"/><path d="M16 6V42" fill="__FILL_COLOR__"/><path d="M32 6V42" fill="__FILL_COLOR__"/><path d="M6 15H16" fill="__FILL_COLOR__"/><path d="M32 15H42" fill="__FILL_COLOR__"/><path d="M6 33H16" fill="__FILL_COLOR__"/><path d="M6 24H42" fill="__FILL_COLOR__"/><path d="M32 33H42" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M16 6V42"/><path d="M32 6V42"/><path d="M6 15H16"/><path d="M32 15H42"/><path d="M6 33H16"/><path d="M6 24H42"/><path d="M32 33H42"/>';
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

module.exports = Film;
