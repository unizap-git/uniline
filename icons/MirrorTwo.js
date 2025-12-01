'use strict';

var React = require('react');

function MirrorTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<circle cx="24" cy="17" r="13" fill="__FILL_COLOR__"/><path d="M42 17C42 26.9411 33.9411 35 24 35C14.0589 35 6 26.9411 6 17"/><path d="M42 17H38"/><path d="M10 17H6"/><path d="M30 44H18"/><path d="M24 44V36"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<circle cx="24" cy="17" r="13"/><path d="M42 17C42 26.9411 33.9411 35 24 35C14.0589 35 6 26.9411 6 17"/><path d="M42 17H38"/><path d="M10 17H6"/><path d="M30 44H18"/><path d="M24 44V36"/>';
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

module.exports = MirrorTwo;
