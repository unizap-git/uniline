'use strict';

var React = require('react');

function LandSurveying(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24 26V44"/><path d="M24 26L36 44"/><path d="M24 26L12 44"/><path d="M24 14V20"/><path d="M19 20L29 20"/><rect x="10" y="6" width="26" height="8" fill="__FILL_COLOR__"/><path d="M40 8V12"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24 26V44"/><path d="M24 26L36 44"/><path d="M24 26L12 44"/><path d="M24 14V20"/><path d="M19 20L29 20"/><rect x="10" y="6" width="26" height="8"/><path d="M40 8V12"/>';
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

module.exports = LandSurveying;
