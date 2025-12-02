'use strict';

var React = require('react');

function UsbMemoryStick(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M8,22c0-1.2 0.8-2,2-2h28c1.2,0,2,0.8,2,2v20c0,1.2-0.8,2-2,2H10c-1.2,0-2-0.8-2-2v-20Z" fill="__FILL_COLOR__"/>   <path d="M33,2H15c-1.2,0-2,0.8-2,2v16c0,1.2 0.8,2,2,2h18c1.2,0,2-0.8,2-2V4c0-1.2-0.8-2-2-2ZM23,12c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2ZM29,12c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 22C8 20.8954 8.89543 20 10 20H38C39.1046 20 40 20.8954 40 22V42C40 43.1046 39.1046 44 38 44H10C8.89543 44 8 43.1046 8 42V22Z"/><path d="M15 4H33V20H15V4Z"/><path d="M21 10V12"/><path d="M27 10V12"/>';
    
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

module.exports = UsbMemoryStick;
