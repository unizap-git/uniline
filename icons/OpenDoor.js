'use strict';

var React = require('react');

function OpenDoor(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6,10h14v28H6V10Z" fill="none"/>   <path d="M42.6,8L20.6,2c-0.6,0-1.2,0-1.8 0.4-0.4 0.4-0.8 1-0.8 1.6v40c0,0.6 0.2 1.2 0.8 1.6 0.4 0.2 0.8 0.4 1.2 0.4s0.4,0,0.6,0l22-6c0.8-0.2 1.4-1 1.4-2V10c0-1-0.6-1.6-1.4-2ZM30,26c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M20 4V44L42 38V10L20 4Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M6 10H20V38H6V10Z"/><path d="M28 22V26"/>';
    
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

module.exports = OpenDoor;
