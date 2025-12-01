'use strict';

var React = require('react');

function GreatWall(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4 9V40H44V9H36V16H28V9H20V16H12V9H4Z" fill="__FILL_COLOR__"/><path d="M4 24H44" fill="__FILL_COLOR__"/><path d="M4 32H44" fill="__FILL_COLOR__"/><path d="M24 24V32" fill="__FILL_COLOR__"/><path d="M16 32V40" fill="__FILL_COLOR__"/><path d="M16 16V24" fill="__FILL_COLOR__"/><path d="M32 32V40" fill="__FILL_COLOR__"/><path d="M32 16V24" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M4 9V40H44V9H36V16H28V9H20V16H12V9H4Z"/><path d="M4 24H44"/><path d="M4 32H44"/><path d="M24 24V32"/><path d="M16 32V40"/><path d="M16 16V24"/><path d="M32 32V40"/><path d="M32 16V24"/>';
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

module.exports = GreatWall;
