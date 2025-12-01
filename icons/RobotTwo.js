'use strict';

var React = require('react');

function RobotTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M5 35C5 33.8954 5.89543 33 7 33H41C42.1046 33 43 33.8954 43 35V42H5V35Z" fill="__FILL_COLOR__"/><path d="M42 18L34 18L28 12L34 6L42 6"/><circle cx="8" cy="12" r="4" fill="__FILL_COLOR__"/><path d="M12 12L28 12"/><path d="M10 16L18 33"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M5 35C5 33.8954 5.89543 33 7 33H41C42.1046 33 43 33.8954 43 35V42H5V35Z"/><path d="M42 18L34 18L28 12L34 6L42 6"/><circle cx="8" cy="12" r="4"/><path d="M12 12L28 12"/><path d="M10 16L18 33"/>';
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

module.exports = RobotTwo;
