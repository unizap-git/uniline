'use strict';

var React = require('react');

function ShoppingCartTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M5 7H11L18 24H35.5L43 10"/><path d="M21 12L33 12"/><path d="M27 6V18"/><path d="M18 24L14 30H40"/><circle cx="19" cy="39" r="3" fill="__FILL_COLOR__"/><circle cx="35" cy="39" r="3" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M5 7H11L18 24H35.5L43 10"/><path d="M21 12L33 12"/><path d="M27 6V18"/><path d="M18 24L14 30H40"/><circle cx="19" cy="39" r="3"/><circle cx="35" cy="39" r="3"/>';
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

module.exports = ShoppingCartTwo;
