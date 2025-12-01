'use strict';

var React = require('react');

function Garage(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="6" y="5" width="36" height="38" fill="__FILL_COLOR__"/><rect x="12" y="12" width="24" height="6" fill="__FILL_COLOR__"/><path d="M16 18V43" fill="__FILL_COLOR__"/><path d="M32 18V43" fill="__FILL_COLOR__"/><path d="M16 24H32" fill="__FILL_COLOR__"/><path d="M16 30H32" fill="__FILL_COLOR__"/><path d="M16 36H32" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<rect x="6" y="5" width="36" height="38"/><rect x="12" y="12" width="24" height="6"/><path d="M16 18V43"/><path d="M32 18V43"/><path d="M16 24H32"/><path d="M16 30H32"/><path d="M16 36H32"/>';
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

module.exports = Garage;
