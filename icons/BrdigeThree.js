'use strict';

var React = require('react');

function BrdigeThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M8 12V38" fill="__FILL_COLOR__"/><path d="M40 12V38" fill="__FILL_COLOR__"/><path d="M8 38C8 38 16 27 24 27C32 27 40 38 40 38" fill="__FILL_COLOR__"/><path d="M4 27H44" fill="__FILL_COLOR__"/><path d="M4 19H44" fill="__FILL_COLOR__"/><path d="M24 15L24 27" fill="__FILL_COLOR__"/><path d="M16 19L16 27" fill="__FILL_COLOR__"/><path d="M32 19L32 27" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M8 12V38"/><path d="M40 12V38"/><path d="M8 38C8 38 16 27 24 27C32 27 40 38 40 38"/><path d="M4 27H44"/><path d="M4 19H44"/><path d="M24 15L24 27"/><path d="M16 19L16 27"/><path d="M32 19L32 27"/>';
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

module.exports = BrdigeThree;
