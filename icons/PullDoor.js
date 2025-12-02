'use strict';

var React = require('react');

function PullDoor(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24.2,8h17.8v32h-17.8" fill="none"/>   <path d="M25.4,2.4c-0.4-0.4-1-0.6-1.6-0.4L5.6,6c-1 0.2-1.6 1-1.6,2v32c0,1 0.6 1.8 1.6,2l18.2,4c0,0,0.2,0,0.4,0,0.4,0,0.8,0,1.2-0.4 0.4-0.4 0.8-1 0.8-1.6V4c0-0.6-0.2-1.2-0.8-1.6ZM20,26c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 8V40L24.2 44V4L6 8Z"/><path d="M24.2002 8H42.0002V40H24.2002"/><path d="M18 22V26"/>';
    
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

module.exports = PullDoor;
