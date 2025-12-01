'use strict';

var React = require('react');

function ConnectAddressTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6 24C6 33.9411 14.0589 42 24 42C33.9411 42 42 33.9411 42 24"/><path d="M24 14L24 42"/><path d="M6 24H12"/><path d="M36 24H42"/><circle cx="24" cy="10" r="4" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M6 24C6 33.9411 14.0589 42 24 42C33.9411 42 42 33.9411 42 24"/><path d="M24 14L24 42"/><path d="M6 24H12"/><path d="M36 24H42"/><circle cx="24" cy="10" r="4"/>';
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

module.exports = ConnectAddressTwo;
