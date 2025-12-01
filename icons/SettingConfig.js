'use strict';

var React = require('react');

function SettingConfig(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.5 10H35.5" fill="__FILL_COLOR__"/><path d="M27.5 6V14" fill="__FILL_COLOR__"/><path d="M27.5 10L5.5 10" fill="__FILL_COLOR__"/><path d="M13.5 24H5.5" fill="__FILL_COLOR__"/><path d="M21.5 20V28" fill="__FILL_COLOR__"/><path d="M43.5 24H21.5" fill="__FILL_COLOR__"/><path d="M41.5 38H35.5" fill="__FILL_COLOR__"/><path d="M27.5 34V42" fill="__FILL_COLOR__"/><path d="M27.5 38H5.5" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M41.5 10H35.5"/><path d="M27.5 6V14"/><path d="M27.5 10L5.5 10"/><path d="M13.5 24H5.5"/><path d="M21.5 20V28"/><path d="M43.5 24H21.5"/><path d="M41.5 38H35.5"/><path d="M27.5 34V42"/><path d="M27.5 38H5.5"/>';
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

module.exports = SettingConfig;
