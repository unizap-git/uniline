'use strict';

var React = require('react');

function Tower(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="17" y="31" width="14" height="13" fill="__FILL_COLOR__"/><rect x="19" y="17" width="10" height="14" fill="__FILL_COLOR__"/><rect x="21" y="4" width="6" height="13" fill="__FILL_COLOR__"/><path d="M4 44H44"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="17" y="31" width="14" height="13"/><rect x="19" y="17" width="10" height="14"/><rect x="21" y="4" width="6" height="13"/><path d="M4 44H44"/>';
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

module.exports = Tower;
