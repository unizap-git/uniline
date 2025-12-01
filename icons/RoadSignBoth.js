'use strict';

var React = require('react');

function RoadSignBoth(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M10 8V16H38L42 12L38 8H10Z" fill="__FILL_COLOR__"/><path d="M38 23V31H10L6 27L10 23H38Z" fill="__FILL_COLOR__"/><path d="M24 31V44"/><path d="M24 16V23"/><path d="M24 4V8"/><path d="M19 44H29"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M10 8V16H38L42 12L38 8H10Z"/><path d="M38 23V31H10L6 27L10 23H38Z"/><path d="M24 31V44"/><path d="M24 16V23"/><path d="M24 4V8"/><path d="M19 44H29"/>';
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

module.exports = RoadSignBoth;
