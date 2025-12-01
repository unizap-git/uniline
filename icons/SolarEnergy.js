'use strict';

var React = require('react');

function SolarEnergy(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="4" y="8" width="40" height="24" rx="2" fill="__FILL_COLOR__"/><path d="M30 32L30 8" fill="__FILL_COLOR__"/><path d="M18 32L18 8" fill="__FILL_COLOR__"/><path d="M42 20L6 20" fill="__FILL_COLOR__"/><path d="M24 41V32" fill="__FILL_COLOR__"/><path d="M31 41H17" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="24" rx="2"/><path d="M30 32L30 8"/><path d="M18 32L18 8"/><path d="M42 20L6 20"/><path d="M24 41V32"/><path d="M31 41H17"/>';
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

module.exports = SolarEnergy;
