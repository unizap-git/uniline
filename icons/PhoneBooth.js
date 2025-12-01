'use strict';

var React = require('react');

function PhoneBooth(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="14" y="34" width="20" height="9" fill="__FILL_COLOR__"/><rect x="14" y="4" width="20" height="6" fill="__FILL_COLOR__"/><path d="M14 10V34"/><path d="M20 10V34"/><path d="M22 16V20"/><path d="M32 26L14 26"/><path d="M34 10V34"/><path d="M4 44H44"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="14" y="34" width="20" height="9"/><rect x="14" y="4" width="20" height="6"/><path d="M14 10V34"/><path d="M20 10V34"/><path d="M22 16V20"/><path d="M32 26L14 26"/><path d="M34 10V34"/><path d="M4 44H44"/>';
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

module.exports = PhoneBooth;
