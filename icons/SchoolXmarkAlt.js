'use strict';

var React = require('react');

function SchoolXmarkAlt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M13.4,23.2l10.6-13.2,10.6,13.2c0.4 0.4 1 0.8 1.6 0.8h5.8v2.2c-1.6-0.4-3.6,0-5 1.2-2-2-5.2-2-7,0,0,0,0,0-0.2 0.2,0-0.6 0.2-1 0.2-1.6,0-3.4-2.6-6-6-6s-6,2.6-6,6,2.6,6,6,6,3.6-0.8,4.6-2.2c-0.4 1.6,0,3.4 1.4,4.6-1.4 1.4-1.8,3.8-1,5.6H8c-1.2,0-2-0.8-2-2v-14h5.8c0.6,0,1.2-0.2 1.6-0.8Z" fill="__FILL_COLOR__"/>   <path d="M35,29.6c-0.8-0.8-2-0.8-2.8,0-0.8 0.8-0.8,2,0,2.8l2.2,2.2-2.2,2.2c-0.8 0.8-0.8,2,0,2.8 0.8 0.8,2,0.8,2.8,0l2.2-2.2,2.2,2.2c0.2 0.2 0.6 0.4 1 0.6,0,0,0,0,0,0,0.6,0,1.2,0,1.8-0.6 0.8-0.8 0.8-2,0-2.8l-2.2-2.2,2.2-2.2h0c0.8-0.8 0.8-2,0-2.8h0s0,0-0.2-0.2c-0.8-0.6-1.8-0.4-2.6 0.2l-2.2,2.2-2.2-2.2ZM24,24c-1.2,0-2,0.8-2,2s0.8,2,2,2,2-0.8,2-2-0.8-2-2-2ZM5,20l5.4-7.2c0.4-0.6 1-0.8 1.6-0.8h5.2l-6.4,8h-5.8ZM30.8,12l6.4,8h5.8l-5.4-7.2c-0.4-0.6-1-0.8-1.6-0.8h-5.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33.7,30.9l3.5,3.5M37.3,34.5l3.5,3.5M37.3,34.5l-3.5,3.5M37.3,34.5l3.5-3.5M14.2,22l10-12,10,12M14.2,22h-6v16h18.2M14.2,22h-8l6-8h8.7s-6.7,8-6.7,8ZM34.2,22h6v3.1M34.2,22h8l-6-8h-8.7s6.7,8,6.7,8ZM28.2,26c0,2.2-1.8,4-4,4s-4-1.8-4-4,1.8-4,4-4,4,1.8,4,4Z"/>';
    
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

module.exports = SchoolXmarkAlt;
