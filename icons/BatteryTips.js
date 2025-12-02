'use strict';

var React = require('react');

function BatteryTips(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M20,6v-2c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2v2h-8Z" fill="__FILL_COLOR__"/>   <path d="M32,6h-16c-2.2,0-4,1.8-4,4v32c0,2.2 1.8,4,4,4h16c2.2,0,4-1.8,4-4V10c0-2.2-1.8-4-4-4ZM24,36c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM26,28c0,1.2-0.8,2-2,2s-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="14" y="44" width="36" height="20" rx="2" transform="rotate(-90 14 44)"/><path d="M20 6L20 4C20 2.89543 20.8954 2 22 2L26 2C27.1046 2 28 2.89543 28 4L28 6L20 6Z"/><path d="M24 28L24 18"/><circle r="2" transform="matrix(-1.31134e-07 -1 -1 1.31134e-07 24 34)"/>';
    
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

module.exports = BatteryTips;
