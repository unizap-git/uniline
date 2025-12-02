'use strict';

var React = require('react');

function WaterfallsV(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M23 20L23 6L6 6L6 20L23 20Z" fill="__FILL_COLOR__"/><path d="M42 42V28L25 28L25 42H42Z" fill="__FILL_COLOR__"/><path d="M31 6V20H42V6H31Z" fill="__FILL_COLOR__"/><path d="M6 28L6 42H17V28H6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M23 20L23 6L6 6L6 20L23 20Z"/><path d="M42 42V28L25 28L25 42H42Z"/><path d="M31 6V20H42V6H31Z"/><path d="M6 28L6 42H17V28H6Z"/>';
    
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

module.exports = WaterfallsV;
