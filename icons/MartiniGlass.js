'use strict';

var React = require('react');

function MartiniGlass(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M10.00004 6c-0.78476 0-1.497 0.45894-1.82128 1.17356-0.32426 0.71464-0.20064 1.55286 0.31612 2.14344L22 24.7514V38H18.00004c-1.10458 0-2 0.8954-2 2s0.89542 2 2 2H30c1.1046 0 2-0.8954 2-2s-0.8954-2-2-2h-4v-13.2486l13.5052-15.43438c0.5168-0.59058 0.6404-1.42882 0.3162-2.14344C39.497 6.45894 38.7848 6 38 6H10.00004ZM30.0924 14H17.90756l-3.5-4h19.18484l-3.5 4Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,24l15.8-18H8.2l15.8,18ZM24,24v18M17.2,42h13.5M16.2,15h15.6"/>';
    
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

module.exports = MartiniGlass;
