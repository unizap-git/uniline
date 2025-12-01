'use strict';

var React = require('react');

function TShirt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M9 9L18 4H30L39 9L43 24L35 30V44H13V30L5 24L9 9Z" fill="__FILL_COLOR__"/><path d="M13 31L13 24"/><path d="M35 31L35 24"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M9 9L18 4H30L39 9L43 24L35 30V44H13V30L5 24L9 9Z"/><path d="M13 31L13 24"/><path d="M35 31L35 24"/>';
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

module.exports = TShirt;
