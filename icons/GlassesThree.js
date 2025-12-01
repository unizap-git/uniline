'use strict';

var React = require('react');

function GlassesThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<circle cx="12" cy="33" r="7" fill="__FILL_COLOR__"/><path d="M29 33C29 29.6863 27.5 27 24 27C20.5 27 19 29.6863 19 33"/><circle cx="36" cy="33" r="7" fill="__FILL_COLOR__"/><path d="M14 8H12C8.68629 8 6 10.6863 6 14V22"/><path d="M34 8H36C39.3137 8 42 10.6863 42 14V22"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<circle cx="12" cy="33" r="7"/><path d="M29 33C29 29.6863 27.5 27 24 27C20.5 27 19 29.6863 19 33"/><circle cx="36" cy="33" r="7"/><path d="M14 8H12C8.68629 8 6 10.6863 6 14V22"/><path d="M34 8H36C39.3137 8 42 10.6863 42 14V22"/>';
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

module.exports = GlassesThree;
