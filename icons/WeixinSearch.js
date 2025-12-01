'use strict';

var React = require('react');

function WeixinSearch(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6 16L12.5 17.5" fill="__FILL_COLOR__"/><path d="M8 42L14 24" fill="__FILL_COLOR__"/><path d="M38 42L21 24" fill="__FILL_COLOR__"/><path d="M42 16L22.5 17.5" fill="__FILL_COLOR__"/><path d="M20 6L18 13" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M6 16L12.5 17.5"/><path d="M8 42L14 24"/><path d="M38 42L21 24"/><path d="M42 16L22.5 17.5"/><path d="M20 6L18 13"/>';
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

module.exports = WeixinSearch;
