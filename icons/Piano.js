'use strict';

var React = require('react');

function Piano(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="4" y="8" width="40" height="16" fill="__FILL_COLOR__"/><rect x="4" y="24" width="40" height="16"/><path d="M10 24V32"/><path d="M16 24V32"/><path d="M26 24V32"/><path d="M32 24V32"/><path d="M38 24V32"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="16"/><rect x="4" y="24" width="40" height="16"/><path d="M10 24V32"/><path d="M16 24V32"/><path d="M26 24V32"/><path d="M32 24V32"/><path d="M38 24V32"/>';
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

module.exports = Piano;
