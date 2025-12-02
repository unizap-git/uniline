'use strict';

var React = require('react');

function ExchangeThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42.6,6.4L24.6 1c-0.4,0-0.8,0-1.2,0L5.4,6.4c-0.8 0.2-1.4 1-1.4,2v10.8c0,12.2,7.8,23,19.4,26.8 0.2,0,0.4,0,0.6,0s0.4,0,0.6,0c11.6-3.8,19.4-14.6,19.4-26.8v-10.8c0-0.8-0.6-1.6-1.4-2ZM31,27h-9.2l1.6 1.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-5-5c0,0-0.4-0.4-0.4-0.6-0.2-0.4-0.2-1,0-1.6 0.2-0.4 0.6-0.8 1-1 0.2,0,0.6,0,0.8,0h14c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM32.8,19.8c-0.2 0.4-0.6 0.8-1 1-0.2,0-0.6,0-0.8,0h-14c-1.2,0-2-0.8-2-2s0.8-2,2-2h9.2l-1.6-1.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l5,5c0,0,0.4 0.4 0.4 0.6 0.2 0.4 0.2 1,0,1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 8.25564L24.0086 3L42 8.25564V19.0337C42 30.3622 34.7502 40.4194 24.0026 44.0005C13.2521 40.4195 6 30.36 6 19.0287V8.25564Z"/><path d="M17 19L31 19"/><path d="M17 25L31 25"/><path d="M31 19L26 14"/><path d="M22 30L17 25"/>';
    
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

module.exports = ExchangeThree;
