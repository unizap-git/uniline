'use strict';

var React = require('react');

function Gemini(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4 6C4 6 15.5878 14 24 14C32.4122 14 44 6 44 6" fill="__FILL_COLOR__"/><path d="M4 42C4 42 15.5878 34 24 34C32.4122 34 44 42 44 42" fill="__FILL_COLOR__"/><path d="M15 12V36" fill="__FILL_COLOR__"/><path d="M33 12V36" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M4 6C4 6 15.5878 14 24 14C32.4122 14 44 6 44 6"/><path d="M4 42C4 42 15.5878 34 24 34C32.4122 34 44 42 44 42"/><path d="M15 12V36"/><path d="M33 12V36"/>';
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

module.exports = Gemini;
