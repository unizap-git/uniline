'use strict';

var React = require('react');

function ShieldAdd(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42.6,6.4L24.6 1c-0.4,0-0.8,0-1.2,0L5.4,6.4c-0.8 0.2-1.4 1-1.4,2v10.8c0,12.2,7.8,23,19.4,26.8 0.2,0,0.4,0,0.6,0s0.4,0,0.6,0c11.6-3.8,19.4-14.6,19.4-26.8v-10.8c0-0.8-0.6-1.6-1.4-2ZM32,25h-6v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 8.25564L24.0086 3L42 8.25564V19.0337C42 30.3622 34.7502 40.4194 24.0026 44.0005C13.2521 40.4195 6 30.36 6 19.0287V8.25564Z"/><path d="M23.9497 14.9497V30.9497"/><path d="M15.9497 22.9497H31.9497"/>';
    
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

module.exports = ShieldAdd;
