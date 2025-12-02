'use strict';

var React = require('react');

function ListCheckbox(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M20 24H44H20Z" fill="__FILL_COLOR__"/><path d="M20 24H44"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20 38H44H20Z" fill="__FILL_COLOR__"/><path d="M20 38H44"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20 10H44H20Z" fill="__FILL_COLOR__"/><path d="M20 10H44"/><rect x="4" y="34" width="8" height="8" fill="__FILL_COLOR__"/><rect x="4" y="20" width="8" height="8" fill="__FILL_COLOR__"/><rect x="4" y="6" width="8" height="8" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M20 24H44H20Z"/><path d="M20 24H44"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20 38H44H20Z"/><path d="M20 38H44"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20 10H44H20Z"/><path d="M20 10H44"/><rect x="4" y="34" width="8" height="8"/><rect x="4" y="20" width="8" height="8"/><rect x="4" y="6" width="8" height="8"/>';
    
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

module.exports = ListCheckbox;
