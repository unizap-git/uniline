'use strict';

var React = require('react');

function FloorTile(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3" fill="__FILL_COLOR__"/><path d="M28 6L6 28" fill="__FILL_COLOR__"/><path d="M42 20L20 42" fill="__FILL_COLOR__"/><path d="M40 8L8 40" fill="__FILL_COLOR__"/><path d="M12 22L19 29" fill="__FILL_COLOR__"/><path d="M29 19L36 26" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M28 6L6 28"/><path d="M42 20L20 42"/><path d="M40 8L8 40"/><path d="M12 22L19 29"/><path d="M29 19L36 26"/>';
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

module.exports = FloorTile;
