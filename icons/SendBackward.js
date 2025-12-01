'use strict';

var React = require('react');

function SendBackward(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect width="36" height="8" transform="matrix(1 0 0 -1 6 14)" fill="__FILL_COLOR__"/><rect width="36" height="8" transform="matrix(1 0 0 -1 6 28)" fill="__FILL_COLOR__"/><path d="M30 36L24 42L18 36V36"/><path d="M24 42V28"/><path d="M24 14V20"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect width="36" height="8" transform="matrix(1 0 0 -1 6 14)"/><rect width="36" height="8" transform="matrix(1 0 0 -1 6 28)"/><path d="M30 36L24 42L18 36V36"/><path d="M24 42V28"/><path d="M24 14V20"/>';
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

module.exports = SendBackward;
