'use strict';

var React = require('react');

function Planet(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M37.6,15.6c4.2 0.4,7.2 1.6,7.6,3.8 1.2,4.2-7.4,10.2-19.2,13.4-11.8,3.2-22.2,2.2-23.4-2-0.6-2.2 1.4-5,5.2-7.4" fill="none"/>   <g>     <path d="M10.8,30.6c4,0.4,9-0.2,14.2-1.6,5.2-1.4,10-3.4,13.2-5.8,2.2-1.6,3-2.6,3.2-3,0-0.2,0-0.4,0-0.6-2-7.6-9-13.4-17.4-13.4S6,14,6,24s0.4,3.8 1,5.6c0.6 0.2 1.8 0.8,3.8 0.8Z" fill="__FILL_COLOR__"/>     <path d="M27.2,36.6c-4.8 1.2-9.4,2-13.6,2,3,2.2,6.6,3.4,10.6,3.4,7.4,0,13.8-4.4,16.6-10.8-3.8,2.2-8.4,4-13.4,5.4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M45.2,19.4c1.2,4.2-7.4,10.2-19.2,13.4-11.8,3.2-22.2,2.2-23.4-2" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 40C32.8366 40 40 32.8366 40 24C40 15.1634 32.8366 8 24 8C15.1634 8 8 15.1634 8 24C8 32.8366 15.1634 40 24 40Z"/><path d="M37.5641 15.5098C41.7833 15.878 44.6787 17.1724 45.2504 19.306C46.3939 23.5737 37.8068 29.5827 26.0705 32.7274C14.3343 35.8721 3.89316 34.9617 2.74963 30.694C2.1505 28.458 4.22245 25.744 8.01894 23.2145"/>';
    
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

module.exports = Planet;
