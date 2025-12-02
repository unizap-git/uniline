'use strict';

var React = require('react');

function SchoolLock(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M22.8,6.4c0.6-0.4 1.6-0.4,2.2,0l12,8c1 0.6 1.2 1.8 0.6,2.8-0.4 0.6-1 0.8-1.6 0.8-0.4,0-0.8,0-1-0.2,0,0,0,0,0,0l-2.8-2v3.4c-2.2 0.2-4,1.4-5.4,3-0.2,0-0.4,0-0.6,0h-4c-1.2,0-2,0.8-2,2s0.8,2,2,2h3c0,0.4,0,0.6,0,1v0.6c-2.4 1.2-4,3.6-4,6.4v4c0,1.4 0.4,2.8 1.2,4h-6.2V15.8l-2.8,2c-1 0.6-2.2 0.4-2.8-0.6-0.6-1-0.4-2.2 0.6-2.8,0,0,12-8,12-8ZM20,18c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M33,22c1.2,0,2.2 0.4,3 1,0,0,0,0,0,0,1.2 1 1.8,2.4 1.8,3.8v3c2.2,0,4,1.8,4,4v4c0,2.2-1.8,4-4,4h-10c-2.2,0-4-1.8-4-4v-4c0-2.2 1.8-4,4-4v-3c0-2.4 1.8-4.4,4-4.8h0c0.4,0,0.6,0,1,0ZM33,26c-0.6,0-1 0.4-1 1v3h2v-3c0-0.6-0.4-1-1-1Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M7.4,22.4l4.6-1.2v21h-4c-1.2,0-2-0.8-2-2v-15.8c0-0.8 0.6-1.6 1.4-2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15.2,42v-20.2l-9,2.5v17.7h9ZM15.2,42V12M15.2,42h4.5M33.2,17.2v-5.2M37.7,15l-13.5-9-13.5,9M22,17.2h4.5M22,24h2.2M31,33v-5.6c0-1.9,1.5-3.4,3.4-3.4s3.4,1.5,3.4,3.4v5.6M28.7,33h11.2c1.2,0,2.2,1,2.2,2.2v4.5c0,1.2-1,2.2-2.2,2.2h-11.2c-1.2,0-2.2-1-2.2-2.2v-4.5c0-1.2,1-2.2,2.2-2.2Z"/>';
    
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

module.exports = SchoolLock;
