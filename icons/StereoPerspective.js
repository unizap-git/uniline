'use strict';

var React = require('react');

function StereoPerspective(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4 44V14L14 4H44V34L34 44H4Z" fill="__FILL_COLOR__"/><path d="M34 14V44" fill="__FILL_COLOR__"/><path d="M14 4L14 34" fill="__FILL_COLOR__"/><path d="M4 14L34 14" fill="__FILL_COLOR__"/><path d="M44 4L34 14" fill="__FILL_COLOR__"/><path d="M4 44L14 34" fill="__FILL_COLOR__"/><path d="M14 34L44 34" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M4 44V14L14 4H44V34L34 44H4Z"/><path d="M34 14V44"/><path d="M14 4L14 34"/><path d="M4 14L34 14"/><path d="M44 4L34 14"/><path d="M4 44L14 34"/><path d="M14 34L44 34"/>';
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

module.exports = StereoPerspective;
