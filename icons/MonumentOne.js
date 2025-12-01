'use strict';

var React = require('react');

function MonumentOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="14" y="38" width="20" height="6"/><path d="M18 38L20 9L24 4L28 9L30 38H18Z" fill="__FILL_COLOR__"/><path d="M4 44H44"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="14" y="38" width="20" height="6"/><path d="M18 38L20 9L24 4L28 9L30 38H18Z"/><path d="M4 44H44"/>';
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

module.exports = MonumentOne;
