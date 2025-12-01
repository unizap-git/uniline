'use strict';

var React = require('react');

function Editing(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<circle cx="13" cy="35" r="7" fill="__FILL_COLOR__"/><circle cx="35" cy="35" r="7" fill="__FILL_COLOR__"/><path d="M8 6L32 28"/><path d="M40 6L16 28"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<circle cx="13" cy="35" r="7"/><circle cx="35" cy="35" r="7"/><path d="M8 6L32 28"/><path d="M40 6L16 28"/>';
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

module.exports = Editing;
