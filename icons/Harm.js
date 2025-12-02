'use strict';

var React = require('react');

function Harm(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42.6,7.4L24.6,2c-0.4,0-0.8,0-1.2,0L5.4,7.4c-0.8 0.2-1.4 1-1.4,2v10.8c0,12.2,7.8,23,19.4,26.8 0.2,0,0.4,0,0.6,0s0.4,0,0.6,0c11.6-3.8,19.4-14.6,19.4-26.8v-10.8c0-0.8-0.6-1.6-1.4-2ZM31,28.4c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-4.2-4.2-4.2,4.2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l4.2-4.2-4.2-4.2c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l4.2,4.2,4.2-4.2c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-4.2,4.2,4.2,4.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 9.25564L24.0086 4L42 9.25564V20.0337C42 31.3622 34.7502 41.4194 24.0026 45.0005C13.2521 41.4195 6 31.36 6 20.0287V9.25564Z"/><path d="M29.5 18.4082L18.1863 29.7219"/><path d="M18.1865 18.4085L29.5002 29.7222"/>';
    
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

module.exports = Harm;
