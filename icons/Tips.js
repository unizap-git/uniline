'use strict';

var React = require('react');

function Tips(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C14,2,6,10,6,20s4.2,13.2,10.4,16.2l0.6,7c0,1.6 1.4,2.8,3,2.8h8.2c1.6,0,2.8-1.2,3-2.8l0.6-7c6.2-3,10.4-9.2,10.4-16.2,0-10-8-18-18-18ZM27.2,42h-6.4l-0.4-5h7.2l-0.4,5ZM32,23c0,0.6-0.4 1.4-1 1.8-0.4,0-0.6 0.2-1 0.2s-0.6,0-0.8-0.2l-5.2-2.6-5.2,2.6c-0.6 0.4-1.4 0.2-2,0-0.6-0.4-1-1-1-1.8v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v2.8l3.2-1.6c0.6-0.2 1.2-0.2 1.8,0l3.2 1.6v-2.8c0-1.2 0.8-2,2-2s2,0.8,2,2v6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M40 20C40 26.8077 35.7484 32.6224 29.7555 34.9336H24H18.2445C12.2516 32.6224 8 26.8077 8 20C8 11.1634 15.1634 4 24 4C32.8366 4 40 11.1634 40 20Z"/><path d="M29.7557 34.9336L29.0766 43.0831C29.0334 43.6014 28.6001 44 28.08 44H19.9203C19.4002 44 18.9669 43.6014 18.9238 43.0831L18.2446 34.9336"/><path d="M18 17V23L24 20L30 23V17"/>';
    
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

module.exports = Tips;
