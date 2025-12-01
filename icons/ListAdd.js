'use strict';

var React = require('react');

function ListAdd(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M8 28H24" fill="__FILL_COLOR__"/><path d="M8 37H24" fill="__FILL_COLOR__"/><path d="M8 19H40" fill="__FILL_COLOR__"/><path d="M8 10H40" fill="__FILL_COLOR__"/><path d="M30 33H40" fill="__FILL_COLOR__"/><path d="M35 28L35 38" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M8 28H24"/><path d="M8 37H24"/><path d="M8 19H40"/><path d="M8 10H40"/><path d="M30 33H40"/><path d="M35 28L35 38"/>';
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

module.exports = ListAdd;
