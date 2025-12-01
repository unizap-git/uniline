'use strict';

var React = require('react');

function DiamondNecklace(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17 32.4091L24 29L31 32.4091V39.9091L24 44L17 39.9091V32.4091Z" fill="__FILL_COLOR__"/><path d="M8 4C8.45455 12.3333 14 29 24 29C34 29 40 12.7838 40 4"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M17 32.4091L24 29L31 32.4091V39.9091L24 44L17 39.9091V32.4091Z"/><path d="M8 4C8.45455 12.3333 14 29 24 29C34 29 40 12.7838 40 4"/>';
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

module.exports = DiamondNecklace;
