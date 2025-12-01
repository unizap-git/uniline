'use strict';

var React = require('react');

function Hexagonal(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M7 14L41 14" fill="__FILL_COLOR__"/><path d="M7 34L24 4" fill="__FILL_COLOR__"/><path d="M41 34L24 4" fill="__FILL_COLOR__"/><path d="M41 34L7 34" fill="__FILL_COLOR__"/><path d="M41 14L24 44" fill="__FILL_COLOR__"/><path d="M7 14L24 44" fill="__FILL_COLOR__"/><path d="M15.5 9L7 14V24V34L15.5 39L24 44L32.5001 39L41 34V24V14L32.5001 9L24 4L15.5 9Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M7 14L41 14"/><path d="M7 34L24 4"/><path d="M41 34L24 4"/><path d="M41 34L7 34"/><path d="M41 14L24 44"/><path d="M7 14L24 44"/><path d="M15.5 9L7 14V24V34L15.5 39L24 44L32.5001 39L41 34V24V14L32.5001 9L24 4L15.5 9Z"/>';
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

module.exports = Hexagonal;
