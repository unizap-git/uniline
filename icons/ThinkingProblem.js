'use strict';

var React = require('react');

function ThinkingProblem(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44.8,29l-4.8-8.6c-0.2-9.6-8.2-17.4-18-17.4S4,11,4,21s1.8,9.2,5.2,12.6l1.8,9.8c0,1 1 1.6,2,1.6h15c1,0,1.8-0.8,2-1.8l0.8-5,4,0.6c0,0,0.2,0,0.4,0h3c1.2,0,2-0.8,2-2v-4.4l3.4-0.6c0.6,0,1.2-0.6 1.4-1.2 0.2-0.6 0.2-1.2,0-1.8ZM24,34c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1ZM24,25.8v1.2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2,1.6,0,3-1.4,3-3s-1.4-3-3-3-3 1.4-3,3-0.8,2-2,2-2-0.8-2-2c0-3.8,3.2-7,7-7s7,3.2,7,7-2.2,5.8-5,6.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M38 21L43 30L38 31V37H35L29 36L28 43H13L11 32.619C7.92077 29.7028 6 25.5757 6 21C6 12.1634 13.1634 5 22 5C30.8366 5 38 12.1634 38 21Z"/><path d="M17 19C17 16.2386 19.2386 14 22 14C24.7614 14 27 16.2386 27 19C27 21.7614 24.7614 24 22 24V27"/><path d="M22 33V34"/>';
    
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

module.exports = ThinkingProblem;
