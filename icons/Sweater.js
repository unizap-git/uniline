'use strict';

var React = require('react');

function Sweater(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M14 37H6V24L11 9L19 4H24H29L38 9L42 24V37H34V44H24H14V37Z" fill="__FILL_COLOR__"/><path d="M34 28V37"/><path d="M14 28V37"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M14 37H6V24L11 9L19 4H24H29L38 9L42 24V37H34V44H24H14V37Z"/><path d="M34 28V37"/><path d="M14 28V37"/>';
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

module.exports = Sweater;
