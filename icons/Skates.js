'use strict';

var React = require('react');

function Skates(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M5 5H31V13H5V5Z"/><path d="M9 36V13H27V23C41 23 41 32 41 36H9Z" fill="__FILL_COLOR__"/><rect x="7" y="36" width="36" height="6"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M5 5H31V13H5V5Z"/><path d="M9 36V13H27V23C41 23 41 32 41 36H9Z"/><rect x="7" y="36" width="36" height="6"/>';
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

module.exports = Skates;
