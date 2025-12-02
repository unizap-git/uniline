'use strict';

var React = require('react');

function UsbTypeC(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,13H15C6.4,13 1.8,18.6 1.8,24s4.6,11,13.2,11h18c8.6,0,13.2-5.6,13.2-11s-4.6-11-13.2-11ZM36,26h-1v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-2v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-2v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-2v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h1c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 15H33C48 15 48 33 33 33H15C-1.23978e-05 33 -2.86102e-06 15 15 15Z"/><path d="M21 27V21"/><path d="M27 27V21"/><path d="M33 27V21"/><path d="M15 27V21"/><path d="M36 24L12 24"/>';
    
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

module.exports = UsbTypeC;
