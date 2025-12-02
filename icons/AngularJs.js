'use strict';

var React = require('react');

function AngularJs(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<polygon points="20.2 25.2 27.8 25.2 24 16 20.2 25.2" fill="__FILL_COLOR__"/>   <path d="M24,1.4L3,8.8l3.2,27.8,17.8,9.8,17.8-9.8,3.2-27.8L24,1.4ZM32.2,36l-2.6-6.6h-11.2l-2.6,6.6h-5L24,6.4l13.2,29.6h-5Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<polygon points="24 5.9 7.2 12 9.8 34.1 24 42.1 38.2 34.1 40.8 12 24 5.9" stroke-miterlimit="10"/>   <polyline points="16.2 32.5 24 14.1 31.6 32.5" stroke-miterlimit="10"/>   <line x1="18.9" y1="26.1" x2="29.1" y2="26.1" stroke-miterlimit="10"/>';
    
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

module.exports = AngularJs;
