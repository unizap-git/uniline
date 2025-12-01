'use strict';

var React = require('react');

function IndustrialScales(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M10 32H38L42 40H6L10 32Z" fill="__FILL_COLOR__"/><path d="M16 40V44"/><path d="M24 12V32"/><rect x="17" y="4" width="14" height="8" fill="__FILL_COLOR__"/><path d="M32 40V44"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M10 32H38L42 40H6L10 32Z"/><path d="M16 40V44"/><path d="M24 12V32"/><rect x="17" y="4" width="14" height="8"/><path d="M32 40V44"/>';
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

module.exports = IndustrialScales;
