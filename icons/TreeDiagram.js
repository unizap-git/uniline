'use strict';

var React = require('react');

function TreeDiagram(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<circle cx="10" cy="24" r="4" fill="__FILL_COLOR__"/><circle cx="38" cy="10" r="4" fill="__FILL_COLOR__"/><circle cx="38" cy="24" r="4" fill="__FILL_COLOR__"/><circle cx="38" cy="38" r="4" fill="__FILL_COLOR__"/><path d="M34 38L22 38V10H34"/><path d="M14 24L34 24"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<circle cx="10" cy="24" r="4"/><circle cx="38" cy="10" r="4"/><circle cx="38" cy="24" r="4"/><circle cx="38" cy="38" r="4"/><path d="M34 38L22 38V10H34"/><path d="M14 24L34 24"/>';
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

module.exports = TreeDiagram;
