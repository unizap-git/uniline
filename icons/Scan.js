'use strict';

var React = require('react');

function Scan(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M7 24L41 24"/><path d="M24 7L24 41"/><rect x="5" y="5" width="4" height="4" fill="__FILL_COLOR__"/><rect x="14" y="5" width="4" height="4" fill="__FILL_COLOR__"/><rect x="30" y="5" width="4" height="4" fill="__FILL_COLOR__"/><rect x="39" y="5" width="4" height="4" fill="__FILL_COLOR__"/><rect x="39" y="14" width="4" height="4" fill="__FILL_COLOR__"/><rect x="5" y="14" width="4" height="4" fill="__FILL_COLOR__"/><rect x="5" y="39" width="4" height="4" fill="__FILL_COLOR__"/><rect x="14" y="39" width="4" height="4" fill="__FILL_COLOR__"/><rect x="30" y="39" width="4" height="4" fill="__FILL_COLOR__"/><rect x="39" y="39" width="4" height="4" fill="__FILL_COLOR__"/><rect x="39" y="30" width="4" height="4" fill="__FILL_COLOR__"/><rect x="5" y="30" width="4" height="4" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 24L41 24"/><path d="M24 7L24 41"/><rect x="5" y="5" width="4" height="4"/><rect x="14" y="5" width="4" height="4"/><rect x="30" y="5" width="4" height="4"/><rect x="39" y="5" width="4" height="4"/><rect x="39" y="14" width="4" height="4"/><rect x="5" y="14" width="4" height="4"/><rect x="5" y="39" width="4" height="4"/><rect x="14" y="39" width="4" height="4"/><rect x="30" y="39" width="4" height="4"/><rect x="39" y="39" width="4" height="4"/><rect x="39" y="30" width="4" height="4"/><rect x="5" y="30" width="4" height="4"/>';
    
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

module.exports = Scan;
