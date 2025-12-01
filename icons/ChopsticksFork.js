'use strict';

var React = require('react');

function ChopsticksFork(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M14 4V44" fill="__FILL_COLOR__"/><path d="M8 5V15C8 20 14 20 14 20C14 20 20 20 20 15V5" fill="__FILL_COLOR__"/><path d="M37 4L40 44" fill="__FILL_COLOR__"/><path d="M31 4L28 44" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M14 4V44"/><path d="M8 5V15C8 20 14 20 14 20C14 20 20 20 20 15V5"/><path d="M37 4L40 44"/><path d="M31 4L28 44"/>';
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

module.exports = ChopsticksFork;
