'use strict';

var React = require('react');

function BabyPants(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36,37c0-1.6 0.6-3.2 1.2-5.2 1.2-3.6,2.8-8.4,2.8-16.8s-3.4-11-4.4-12.2c-0.4-0.4-1-0.8-1.6-0.8H14c-0.4,0-0.6,0-0.8 0.2-1.4 0.8-6.2,4-6.2,16.8s4.8,27,10,27,4-2.2,4-4.4v-17.6c0-0.6 0.2-1 0.4-1.2 0.4-0.2 0.8-0.4 1.4-0.4s2.2 0.2,2.2 1.6v11c0,6.2,3.6,9.8,6.6,11 1 0.4 1.8 0.6,2.6 0.6 1.2,0,2.4-0.4,3.2-1.2,2.2-2.2 0.6-4.8-0.4-6-0.6-0.8-1.2-1.6-1.2-2.4ZM10,14c-1.2,0-2-0.8-2-2s0.8-2,2-2h27c1.2,0,2,0.8,2,2s-0.8,2-2,2H10Z" fill="__FILL_COLOR__"/>   <path d="M11.2,15.2l-4-0.4c0.2-3 0.8-5.6 1.8-7.6l3.6 1.6c-0.8 1.6-1.2,3.8-1.4,6.4Z" fill="__FILL_COLOR__"/>   <path d="M40,15h-4c0-1.8-0.4-3.6-1-5.2l3.8-1.4c0.8,2.2 1.2,4.4 1.2,6.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M34 4H14C12 5 9 9 9 19C9 31.5 14 44 17 44C19 44 19 41.5 19 41.5V24C19 19 27 19.5 27 24V35C27 43 34 46 36 44C38 42 34 40 34 37C34 32 38 28 38 15C38 10 35.6667 6 34 4Z"/><path d="M10 12H37"/><path d="M10.8032 8C10.0707 9.69577 9.46541 11.9812 9.17871 15"/><path d="M37.9995 15C37.9995 12.7719 37.5362 10.7424 36.875 9"/>';
    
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

module.exports = BabyPants;
