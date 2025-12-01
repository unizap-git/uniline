'use strict';

var React = require('react');

function ListSuccess(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M20 10H44"/><path d="M20 24H44"/><path d="M20 38H44"/><circle cx="8" cy="24" r="4" fill="__FILL_COLOR__"/><circle cx="8" cy="38" r="4" fill="__FILL_COLOR__"/><path d="M4 10L7 13L13 7"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M20 10H44"/><path d="M20 24H44"/><path d="M20 38H44"/><circle cx="8" cy="24" r="4"/><circle cx="8" cy="38" r="4"/><path d="M4 10L7 13L13 7"/>';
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

module.exports = ListSuccess;
