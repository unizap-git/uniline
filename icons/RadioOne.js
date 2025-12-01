'use strict';

var React = require('react');

function RadioOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="5" y="14" width="38" height="28" rx="2"/><path d="M32 22H36"/><path d="M32 28H36"/><path d="M32 34H36"/><circle cx="18" cy="28" r="7" fill="__FILL_COLOR__"/><path d="M10 14V6H38V14"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="5" y="14" width="38" height="28" rx="2"/><path d="M32 22H36"/><path d="M32 28H36"/><path d="M32 34H36"/><circle cx="18" cy="28" r="7"/><path d="M10 14V6H38V14"/>';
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

module.exports = RadioOne;
