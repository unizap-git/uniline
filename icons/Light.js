'use strict';

var React = require('react');

function Light(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24 16V22" fill="__FILL_COLOR__"/><path d="M38.1421 21.8579L33.8994 26.1005" fill="__FILL_COLOR__"/><path d="M44 36H38" fill="__FILL_COLOR__"/><path d="M4 36H10" fill="__FILL_COLOR__"/><path d="M9.85791 21.8579L14.1006 26.1005" fill="__FILL_COLOR__"/><path d="M18 36H30" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24 16V22"/><path d="M38.1421 21.8579L33.8994 26.1005"/><path d="M44 36H38"/><path d="M4 36H10"/><path d="M9.85791 21.8579L14.1006 26.1005"/><path d="M18 36H30"/>';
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

module.exports = Light;
