'use strict';

var React = require('react');

function SchoolAlt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,24c-1.2,0-2,0.8-2,2s0.8,2,2,2,2-0.8,2-2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   <path d="M13.4,23.2l10.6-13.2,10.6,13.2c0.4 0.4 1 0.8 1.6 0.8h5.8v14c0,1.2-0.8,2-2,2H8c-1.2,0-2-0.8-2-2v-14h5.8c0.6,0,1.2-0.2 1.6-0.8ZM18,26c0-3.4,2.6-6,6-6s6,2.6,6,6-2.6,6-6,6-6-2.6-6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M5,20l5.4-7.2c0.4-0.6 1-0.8 1.6-0.8h5.2l-6.4,8h-5.8ZM30.8,12l6.4,8h5.8l-5.4-7.2c-0.4-0.6-1-0.8-1.6-0.8h-5.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.1,22l10-12,10,12M14.1,22h-6v16h32.1v-16h-6M14.1,22H6.1l6-8h8.7s-6.7,8-6.7,8ZM34.2,22h8l-6-8h-8.7l6.7,8ZM28.1,26c0,2.2-1.8,4-4,4s-4-1.8-4-4,1.8-4,4-4,4,1.8,4,4Z"/>';
    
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

module.exports = SchoolAlt;
