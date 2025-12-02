'use strict';

var React = require('react');

function PublicToilet(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<circle cx="15" cy="10" r="4" fill="__FILL_COLOR__"/><circle cx="33" cy="10" r="4" fill="__FILL_COLOR__"/><path d="M10 20H20L18 42H12L10 20Z" fill="__FILL_COLOR__"/><path d="M28 20H38L40 31H37L36 42H30L29 31H26L28 20Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="15" cy="10" r="4"/><circle cx="33" cy="10" r="4"/><path d="M10 20H20L18 42H12L10 20Z"/><path d="M28 20H38L40 31H37L36 42H30L29 31H26L28 20Z"/>';
    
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

module.exports = PublicToilet;
