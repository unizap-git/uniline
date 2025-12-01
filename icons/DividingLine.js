'use strict';

var React = require('react');

function DividingLine(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M5 24H43" fill="__FILL_COLOR__"/><path d="M21 38H27" fill="__FILL_COLOR__"/><path d="M37 38H43" fill="__FILL_COLOR__"/><path d="M21 10H27" fill="__FILL_COLOR__"/><path d="M5 38H11" fill="__FILL_COLOR__"/><path d="M5 10H11" fill="__FILL_COLOR__"/><path d="M37 10H43" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M5 24H43"/><path d="M21 38H27"/><path d="M37 38H43"/><path d="M21 10H27"/><path d="M5 38H11"/><path d="M5 10H11"/><path d="M37 10H43"/>';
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

module.exports = DividingLine;
