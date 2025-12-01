'use strict';

var React = require('react');

function ChartGraph(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="17" y="6" width="14" height="9" fill="__FILL_COLOR__"/><rect x="6" y="33" width="14" height="9" fill="__FILL_COLOR__"/><rect x="28" y="33" width="14" height="9" fill="__FILL_COLOR__"/><path d="M24 16V24"/><path d="M13 33V24H35V33"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="17" y="6" width="14" height="9"/><rect x="6" y="33" width="14" height="9"/><rect x="28" y="33" width="14" height="9"/><path d="M24 16V24"/><path d="M13 33V24H35V33"/>';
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

module.exports = ChartGraph;
