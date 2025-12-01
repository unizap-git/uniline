'use strict';

var React = require('react');

function EnvelopeOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36 16V8H20H4V20V32H12" fill="__FILL_COLOR__"/><path d="M12 40H44V28V16H28H12V28V40Z" fill="__FILL_COLOR__"/><path d="M12 16L28 28L44 16" fill="__FILL_COLOR__"/><path d="M32 16H12V31" fill="__FILL_COLOR__"/><path d="M44 31V16H24" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M36 16V8H20H4V20V32H12"/><path d="M12 40H44V28V16H28H12V28V40Z"/><path d="M12 16L28 28L44 16"/><path d="M32 16H12V31"/><path d="M44 31V16H24"/>';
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

module.exports = EnvelopeOne;
