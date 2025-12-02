'use strict';

var React = require('react');

function SchoolFlagAlt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,24c-1.2,0-2,0.8-2,2s0.8,2,2,2,2-0.8,2-2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   <path d="M34,8c-1.2,0-2,0.8-2,2v10l-8-9.8-10.6,13.2c-0.4 0.4-1 0.8-1.6 0.8h-5.8v14c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2v-14h-5.8s0,0-0.2,0v-6h6c1.2,0,2-0.8,2-2v-6c0-1.2-0.8-2-2-2h-8ZM18,26c0-3.4,2.6-6,6-6s6,2.6,6,6-2.6,6-6,6-6-2.6-6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M10.4,12.8l-5.4,7.2h5.8l6.4-8h-5.2c-0.6,0-1.2 0.2-1.6 0.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.4,22l10-12,10,12M14.4,22h-6v16.1h32.1v-16.1h-6M14.4,22H6.4l6-8h8.7s-6.7,8-6.7,8ZM34.5,22v-7M28.4,26c0,2.2-1.8,4-4,4s-4-1.8-4-4,1.8-4,4-4,4,1.8,4,4ZM34.5,9.9v6h8v-6h-8Z"/>';
    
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

module.exports = SchoolFlagAlt;
