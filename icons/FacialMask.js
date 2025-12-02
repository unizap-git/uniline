'use strict';

var React = require('react');

function FacialMask(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36.6,10.4l-11-4c-1-0.4-2.2-0.4-3.4,0l-11,4c-2,0.8-3.4,2.6-3.4,4.8v16.4c0,1.6 0.6,3 1.8,3.8,3.2,2.4,9.2,6.6,14.2,6.6s11-4,14.2-6.6c1.2-1 1.8-2.4 1.8-3.8V15.2c0-2.2-1.4-4-3.4-4.8Z" fill="__FILL_COLOR__"/>   <path d="M10,28c-3.4,0-6-3.2-6-7s2.6-5,6-5" fill="none" stroke-miterlimit="2"/>   <path d="M38,28c3.4,0,6-3.2,6-7s-2.6-5-6-5" fill="none" stroke-miterlimit="2"/>   <path d="M32,27c-0.4,0-0.6,0-0.8-0.2l-7.2-3.6-7.2,3.6c-1 0.4-2.2,0-2.6-0.8-0.4-1,0-2.2 0.8-2.6l8-4c0.6-0.2 1.2-0.2 1.8,0l8,4c1 0.4 1.4 1.6 0.8,2.6-0.4 0.8-1 1.2-1.8 1.2Z" fill="__FILL_COLOR__"/>   <path d="M29,33c-0.2,0-0.4,0-0.8,0l-4.2-1.8-4.2 1.8c-1 0.4-2.2,0-2.6-1.2-0.4-1,0-2.2 1.2-2.6l5-2c0.4,0,1,0,1.4,0l5,2c1 0.4 1.6 1.6 1.2,2.6-0.4 0.8-1 1.2-1.8 1.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 15.1142C10 13.8463 10.797 12.7154 11.991 12.2889L22.991 8.36036C23.6435 8.12733 24.3565 8.12733 25.009 8.36036L36.009 12.2889C37.203 12.7154 38 13.8463 38 15.1142V31.6041C38 32.4892 37.6101 33.3292 36.9082 33.8682C34.4672 35.7425 28.4345 40 24 40C19.5655 40 13.5328 35.7425 11.0918 33.8682C10.3899 33.3292 10 32.4892 10 31.6041V15.1142Z"/><path d="M10 28C6.68629 28 4 24.8896 4 21.0526C4 17.2157 6.68629 16 10 16"/><path d="M38 28C41.3137 28 44 24.8896 44 21.0526C44 17.2157 41.3137 16 38 16"/><path d="M16 25L24 21L32 25"/><path d="M19 31L24 29L29 31"/>';
    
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

module.exports = FacialMask;
