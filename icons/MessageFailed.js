'use strict';

var React = require('react');

function MessageFailed(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M25.5 37H21L11 42V37H4V7H44V18" fill="__FILL_COLOR__"/><path d="M12 15H15L18 15" fill="__FILL_COLOR__"/><path d="M12 21H18L24 21" fill="__FILL_COLOR__"/><path d="M32 25L44 37" fill="__FILL_COLOR__"/><path d="M44 25L32 37" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M25.5 37H21L11 42V37H4V7H44V18"/><path d="M12 15H15L18 15"/><path d="M12 21H18L24 21"/><path d="M32 25L44 37"/><path d="M44 25L32 37"/>';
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

module.exports = MessageFailed;
