'use strict';

var React = require('react');

function DataArrival(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,4h-12c-0.8,0-1.6 0.4-1.8 1.2-1.4,3.2-3,3.6-4.2,3.6s-2.8-0.4-4.2-3.6c-0.4-0.8-1-1.2-1.8-1.2H6c-1.2,0-2,0.8-2,2v36c0,1.2 0.8,2,2,2h36c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM34.4,19.4l-12,12c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-6-6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l4.6,4.6,10.6-10.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M6 42H42V6H32H30C28.6758 9.15854 26.6758 10.7378 24 10.7378C21.3242 10.7378 19.3242 9.15854 18 6H16H6V42Z"/><path d="M15 24L21 30L33 18"/>';
    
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

module.exports = DataArrival;
