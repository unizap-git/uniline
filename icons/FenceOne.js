'use strict';

var React = require('react');

function FenceOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M8 4V44" fill="__FILL_COLOR__"/><path d="M44 12L4 12" fill="__FILL_COLOR__"/><path d="M40 44L8 12" fill="__FILL_COLOR__"/><path d="M8 44L40 12" fill="__FILL_COLOR__"/><path d="M27 44L8 25" fill="__FILL_COLOR__"/><path d="M40 31L21 12" fill="__FILL_COLOR__"/><path d="M8 31L26 12" fill="__FILL_COLOR__"/><path d="M21 44L40 25" fill="__FILL_COLOR__"/><path d="M44 44L4 44" fill="__FILL_COLOR__"/><path d="M40 4V44" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M8 4V44"/><path d="M44 12L4 12"/><path d="M40 44L8 12"/><path d="M8 44L40 12"/><path d="M27 44L8 25"/><path d="M40 31L21 12"/><path d="M8 31L26 12"/><path d="M21 44L40 25"/><path d="M44 44L4 44"/><path d="M40 4V44"/>';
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

module.exports = FenceOne;
