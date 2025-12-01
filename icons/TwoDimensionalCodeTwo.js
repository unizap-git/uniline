'use strict';

var React = require('react');

function TwoDimensionalCodeTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M18 6H6V18H18V6Z" fill="__FILL_COLOR__"/><path d="M18 30H6V42H18V30Z" fill="__FILL_COLOR__"/><path d="M42 6H30V18H42V6Z" fill="__FILL_COLOR__"/><path d="M24 6V18"/><path d="M42 24H6"/><path d="M34 30V42"/><path d="M42 30V42"/><path d="M26 30V42"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M18 6H6V18H18V6Z"/><path d="M18 30H6V42H18V30Z"/><path d="M42 6H30V18H42V6Z"/><path d="M24 6V18"/><path d="M42 24H6"/><path d="M34 30V42"/><path d="M42 30V42"/><path d="M26 30V42"/>';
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

module.exports = TwoDimensionalCodeTwo;
