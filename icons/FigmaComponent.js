'use strict';

var React = require('react');

function FigmaComponent(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17 12L24 5L31 12L24 19L17 12Z" fill="__FILL_COLOR__"/><path d="M17 36L24 29L31 36L24 43L17 36Z" fill="__FILL_COLOR__"/><path d="M29 24L36 17L43 24L36 31L29 24Z" fill="__FILL_COLOR__"/><path d="M5 24L12 17L19 24L12 31L5 24Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17 12L24 5L31 12L24 19L17 12Z"/><path d="M17 36L24 29L31 36L24 43L17 36Z"/><path d="M29 24L36 17L43 24L36 31L29 24Z"/><path d="M5 24L12 17L19 24L12 31L5 24Z"/>';
    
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

module.exports = FigmaComponent;
