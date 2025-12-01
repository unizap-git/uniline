'use strict';

var React = require('react');

function SortAmountDown(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M23 8H43" fill="__FILL_COLOR__"/><path d="M14 41L6 33" fill="__FILL_COLOR__"/><path d="M14 7V41" fill="__FILL_COLOR__"/><path d="M23 18H39" fill="__FILL_COLOR__"/><path d="M23 28H35" fill="__FILL_COLOR__"/><path d="M23 38H31" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M23 8H43"/><path d="M14 41L6 33"/><path d="M14 7V41"/><path d="M23 18H39"/><path d="M23 28H35"/><path d="M23 38H31"/>';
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

module.exports = SortAmountDown;
