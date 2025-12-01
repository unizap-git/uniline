'use strict';

var React = require('react');

function RowHeight(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16 35L10 41L4 35" fill="__FILL_COLOR__"/><path d="M16 13L10 7L4 13" fill="__FILL_COLOR__"/><path d="M10 7V41" fill="__FILL_COLOR__"/><path d="M44 9H22" fill="__FILL_COLOR__"/><path d="M36 19H22" fill="__FILL_COLOR__"/><path d="M44 29H22" fill="__FILL_COLOR__"/><path d="M36 39H22" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M16 35L10 41L4 35"/><path d="M16 13L10 7L4 13"/><path d="M10 7V41"/><path d="M44 9H22"/><path d="M36 19H22"/><path d="M44 29H22"/><path d="M36 39H22"/>';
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

module.exports = RowHeight;
