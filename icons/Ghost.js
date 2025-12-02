'use strict';

var React = require('react');

function Ghost(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C14,2,6,10,6,20v24c0,0.8 0.4 1.6 1.2 1.8 0.8 0.4 1.6,0,2.2-0.4l2.6-2.6,2.6,2.6c0.4 0.4 1 0.6 1.6 0.6 0.6,0,1.2-0.4 1.4-0.8l2.4-3.6,2.4,3.6c0.8 1.2,2.6 1.2,3.4,0l2.4-3.6,2.4,3.6c0.4 0.4 0.8 0.8 1.4 0.8 0.6,0,1.2,0,1.6-0.6l2.6-2.6,2.6,2.6c0.4 0.4 0.8 0.6 1.4 0.6s0.6,0,0.8,0c0.8-0.4 1.2-1 1.2-1.8v-24c0-10-8-18-18-18ZM21,22h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM33,22h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 44L12 40L16 44L20 38L24 44L28 38L32 44L36 40L40 44V20C40 11.1634 32.8366 4 24 4C15.1634 4 8 11.1634 8 20V44Z"/><path d="M19 20H21"/><path d="M31 20H33"/>';
    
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

module.exports = Ghost;
