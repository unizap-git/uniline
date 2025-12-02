'use strict';

var React = require('react');

function IdCard(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,6H6c-2.2,0-4,1.8-4,4v28c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V10c0-2.2-1.8-4-4-4ZM12,14h6c1.2,0,2,0.8,2,2s-0.8,2-2,2h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM12,22h6c1.2,0,2,0.8,2,2s-0.8,2-2,2h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM36,34H12c-1.2,0-2-0.8-2-2s0.8-2,2-2h24c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM38,24c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 8H6C4.89543 8 4 8.89543 4 10V38C4 39.1046 4.89543 40 6 40H42C43.1046 40 44 39.1046 44 38V10C44 8.89543 43.1046 8 42 8Z"/><path d="M36 16H28V24H36V16Z"/><path d="M12 32H36"/><path d="M12 16H18"/><path d="M12 24H18"/>';
    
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

module.exports = IdCard;
