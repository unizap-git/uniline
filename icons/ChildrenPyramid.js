'use strict';

var React = require('react');

function ChildrenPyramid(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="15" y="17" width="18" height="8" fill="__FILL_COLOR__"/><path d="M10 25H38V33H10V25Z" fill="__FILL_COLOR__"/><path d="M5 33H43V41H5V33Z" fill="__FILL_COLOR__"/><path d="M24 17V7"/><path d="M29 7L19 7"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="15" y="17" width="18" height="8"/><path d="M10 25H38V33H10V25Z"/><path d="M5 33H43V41H5V33Z"/><path d="M24 17V7"/><path d="M29 7L19 7"/>';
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

module.exports = ChildrenPyramid;
