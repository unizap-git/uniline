'use strict';

var React = require('react');

function Textarea(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16 4C23 4 24 10 24 12C24 14 24 34 24 36C24 38 23 44 16 44" fill="__FILL_COLOR__"/><path d="M32 4C26 4 24 10 24 12C24 14 24 34 24 36C24 38 25 44 32 44" fill="__FILL_COLOR__"/><path d="M17 24L31 24" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M16 4C23 4 24 10 24 12C24 14 24 34 24 36C24 38 23 44 16 44"/><path d="M32 4C26 4 24 10 24 12C24 14 24 34 24 36C24 38 25 44 32 44"/><path d="M17 24L31 24"/>';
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

module.exports = Textarea;
