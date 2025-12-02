'use strict';

var React = require('react');

function DataSheet(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,6H6c-2.2,0-4,1.8-4,4v28c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V10c0-2.2-1.8-4-4-4ZM18,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12ZM26,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-16c0-1.2 0.8-2,2-2s2,0.8,2,2v16ZM34,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-7c0-1.2 0.8-2,2-2s2,0.8,2,2v7Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="32" rx="2"/><path d="M32 25V32"/><path d="M24 16V32"/><path d="M16 20V32"/>';
    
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

module.exports = DataSheet;
