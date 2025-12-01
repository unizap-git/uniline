'use strict';

var React = require('react');

function BezierCurve(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="4" y="30" width="8" height="8" fill="__FILL_COLOR__"/><rect x="36" y="30" width="8" height="8" fill="__FILL_COLOR__"/><rect x="20" y="10" width="8" height="8" fill="__FILL_COLOR__"/><path d="M20 14H4"/><path d="M44 14H28"/><path d="M8 30.0001C8 22.5447 13.0991 16.2803 20 14.5042"/><path d="M28 14.5042C34.9009 16.2803 40 22.5447 40 30.0001"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="4" y="30" width="8" height="8"/><rect x="36" y="30" width="8" height="8"/><rect x="20" y="10" width="8" height="8"/><path d="M20 14H4"/><path d="M44 14H28"/><path d="M8 30.0001C8 22.5447 13.0991 16.2803 20 14.5042"/><path d="M28 14.5042C34.9009 16.2803 40 22.5447 40 30.0001"/>';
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

module.exports = BezierCurve;
