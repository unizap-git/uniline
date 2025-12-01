'use strict';

var React = require('react');

function MailPackage(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4 42H44V30V18H24H4V30V42Z" fill="__FILL_COLOR__"/><path d="M4 18L24 33L44 18" fill="__FILL_COLOR__"/><path d="M24 18H4V33" fill="__FILL_COLOR__"/><path d="M44 33V18H24" fill="__FILL_COLOR__"/><path d="M12 12H36" fill="__FILL_COLOR__"/><path d="M16 6H32" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M4 42H44V30V18H24H4V30V42Z"/><path d="M4 18L24 33L44 18"/><path d="M24 18H4V33"/><path d="M44 33V18H24"/><path d="M12 12H36"/><path d="M16 6H32"/>';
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

module.exports = MailPackage;
