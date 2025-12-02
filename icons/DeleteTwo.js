'use strict';

var React = require('react');

function DeleteTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,9H14c-0.6,0-1.2 0.2-1.6 0.8L2.4,22.8c-0.6 0.8-0.6 1.8,0,2.4l10,13c0.4 0.4 1 0.8 1.6 0.8h30c1.2,0,2-0.8,2-2V11c0-1.2-0.8-2-2-2ZM32.4,27.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-3.6-3.6-3.6,3.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l3.6-3.6-3.6-3.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l3.6,3.6,3.6-3.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-3.6,3.6,3.6,3.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14 11L4 24L14 37H44V11H14Z"/><path d="M21 19L31 29"/><path d="M31 19L21 29"/>';
    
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

module.exports = DeleteTwo;
