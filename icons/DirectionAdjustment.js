'use strict';

var React = require('react');

function DirectionAdjustment(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M20 8L24 4M24 4L28 8M24 4V16" fill="__FILL_COLOR__"/><path d="M20 40L24 44M24 44L28 40M24 44V32" fill="__FILL_COLOR__"/><path d="M40 20L44 24M44 24L40 28M44 24H32" fill="__FILL_COLOR__"/><path d="M8 20L4 24M4 24L8 28M4 24H16" fill="__FILL_COLOR__"/><circle cx="24" cy="24" r="2" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M20 8L24 4M24 4L28 8M24 4V16"/><path d="M20 40L24 44M24 44L28 40M24 44V32"/><path d="M40 20L44 24M44 24L40 28M44 24H32"/><path d="M8 20L4 24M4 24L8 28M4 24H16"/><circle cx="24" cy="24" r="2"/>';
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

module.exports = DirectionAdjustment;
