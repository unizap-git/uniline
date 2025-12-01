'use strict';

var React = require('react');

function Shopping(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39 32H13L8 12H44L39 32Z" fill="__FILL_COLOR__"/><path d="M3 6H6.5L8 12M8 12L13 32H39L44 12H8Z"/><circle cx="13" cy="39" r="3"/><circle cx="39" cy="39" r="3"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M39 32H13L8 12H44L39 32Z"/><path d="M3 6H6.5L8 12M8 12L13 32H39L44 12H8Z"/><circle cx="13" cy="39" r="3"/><circle cx="39" cy="39" r="3"/>';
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

module.exports = Shopping;
