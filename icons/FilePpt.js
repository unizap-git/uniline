'use strict';

var React = require('react');

function FilePpt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M25 41H38V34" fill="__FILL_COLOR__"/><path d="M25 7H38V14" fill="__FILL_COLOR__"/><path d="M25 34.2432V44L10 38.6187V34" fill="__FILL_COLOR__"/><path d="M25 13.973V4L10 9.38125V13.973" fill="__FILL_COLOR__"/><rect x="4" y="14" width="40" height="20" rx="2" fill="__FILL_COLOR__"/><path d="M10 19V29" fill="__FILL_COLOR__"/><path d="M21 19V29" fill="__FILL_COLOR__"/><path d="M35 20V28" fill="__FILL_COLOR__"/><path d="M32 20H35H38" fill="__FILL_COLOR__"/><path d="M10 19H13C14.6569 19 16 20.3431 16 22V22C16 23.6569 14.6569 25 13 25H10" fill="__FILL_COLOR__"/><path d="M21 19H24C25.6569 19 27 20.3431 27 22V22C27 23.6569 25.6569 25 24 25H21" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M25 41H38V34"/><path d="M25 7H38V14"/><path d="M25 34.2432V44L10 38.6187V34"/><path d="M25 13.973V4L10 9.38125V13.973"/><rect x="4" y="14" width="40" height="20" rx="2"/><path d="M10 19V29"/><path d="M21 19V29"/><path d="M35 20V28"/><path d="M32 20H35H38"/><path d="M10 19H13C14.6569 19 16 20.3431 16 22V22C16 23.6569 14.6569 25 13 25H10"/><path d="M21 19H24C25.6569 19 27 20.3431 27 22V22C27 23.6569 25.6569 25 24 25H21"/>';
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

module.exports = FilePpt;
