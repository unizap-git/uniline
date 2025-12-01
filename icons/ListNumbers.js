'use strict';

var React = require('react');

function ListNumbers(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M20 9H42" fill="__FILL_COLOR__"/><path d="M20 19H42" fill="__FILL_COLOR__"/><path d="M20 29H42" fill="__FILL_COLOR__"/><path d="M20 39H42" fill="__FILL_COLOR__"/><path d="M6 29H12V32L6 38V39H12" fill="__FILL_COLOR__"/><path d="M7 11L9 9V19M9 19H7M9 19H11" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M20 9H42"/><path d="M20 19H42"/><path d="M20 29H42"/><path d="M20 39H42"/><path d="M6 29H12V32L6 38V39H12"/><path d="M7 11L9 9V19M9 19H7M9 19H11"/>';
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

module.exports = ListNumbers;
