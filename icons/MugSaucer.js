'use strict';

var React = require('react');

function MugSaucer(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M10 10c-0.56504 0-1.10374 0.23902-1.4829 0.65798-0.37916 0.41898-0.5634 0.97878-0.50716 1.54102l1.2796 12.796C9.80074 30.107 14.1024 34 19.2399 34h1.5203c4.795 0 8.862-3.3914 9.7984-8H34c3.3138 0 6-2.6862 6-6 0-3.3137-2.6862-6-6-6h-2.19l0.18-1.801c0.0564-0.56224-0.128-1.12204-0.507-1.54102C31.1038 10.23902 30.565 10 30 10H10Zm24 12h-2.99l0.4-4H34c1.1046 0 2 0.89544 2 2 0 1.1046-0.8954 2-2 2Z" clip-rule="evenodd"/>   <path fill="__FILL_COLOR__" d="M10 36c-1.10456 0-2 0.8954-2 2s0.89544 2 2 2h22c1.1046 0 2-0.8954 2-2s-0.8954-2-2-2H10Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M32.4,11.8h5.6c3.1,0,5.6,2.5,5.6,5.6s-2.5,5.6-5.6,5.6h-7M4.3,42.8h30.9M4.3,6.2l1.8,18c.6,5.7,5.4,10.1,11.2,10.1h2.1c5.8,0,10.6-4.4,11.2-10.1l1.8-18H4.3Z"/>';
    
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

module.exports = MugSaucer;
