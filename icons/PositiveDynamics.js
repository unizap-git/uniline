'use strict';

var React = require('react');

function PositiveDynamics(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17 33.9502V42.1102" fill="__FILL_COLOR__"/><path d="M9 40V42.0556" fill="__FILL_COLOR__"/><path d="M25 27V42.0714" fill="__FILL_COLOR__"/><path d="M33 18.9614V42.0878" fill="__FILL_COLOR__"/><path d="M41 10.9707V42.0833" fill="__FILL_COLOR__"/><path d="M7 33L34 6" fill="__FILL_COLOR__"/><path d="M23.5 6H34" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M17 33.9502V42.1102"/><path d="M9 40V42.0556"/><path d="M25 27V42.0714"/><path d="M33 18.9614V42.0878"/><path d="M41 10.9707V42.0833"/><path d="M7 33L34 6"/><path d="M23.5 6H34"/>';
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

module.exports = PositiveDynamics;
