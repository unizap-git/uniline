'use strict';

var React = require('react');

function ShutterPriority(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15,12l3-6h12l3,6H15Z" fill="none"/>   <path d="M41,10H7c-2.8,0-5,2.2-5,4.8v24.4c0,2.6,2.2,4.8,5,4.8h34c2.8,0,5-2.2,5-4.8V14.8c0-2.6-2.2-4.8-5-4.8ZM19,36s0,0,0,0c-1,0-2-0.8-2-2,0-1.2 0.8-2,2-2,4,0,7.2-1.2,8-1.8-0.6-0.4-2.4-1-3.4-1.2-2.8-0.8-6.4-1.8-6.4-5,0-5.2,9-5.8,11-5.8 1.2,0,2,0.8,2,2,0,1.2-0.8,2-2,2-3.6,0-6.4 1.2-7 1.8 0.6 0.4,2.4 1,3.4 1.2,2.8 0.8,6.4 1.8,6.4,5,0,5-9.2,5.8-12,5.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 12L18 6H30L33 12H15Z"/><path d="M41 12H7C5.34315 12 4 13.2536 4 14.8V39.2C4 40.7464 5.34315 42 7 42H41C42.6569 42 44 40.7464 44 39.2V14.8C44 13.2536 42.6569 12 41 12Z"/><path d="M28 20C25 20.1296 19 21.0889 19 23.8889C19 27.3889 29 26.6111 29 30.1111C29 32.9111 22.3333 33.8704 19 34"/>';
    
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

module.exports = ShutterPriority;
