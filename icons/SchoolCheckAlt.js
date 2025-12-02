'use strict';

var React = require('react');

function SchoolCheckAlt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43.4,28.6c0.8 0.8 0.8,2,0,2.8l-8,8c-0.8 0.8-2,0.8-2.8,0l-4-4c-0.8-0.8-0.8-2,0-2.8 0.8-0.8,2-0.8,2.8,0l2.6,2.6,6.6-6.6c0.8-0.8,2-0.8,2.8,0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M13.4,23.2l10.6-13.2,10.6,13.2c0.4 0.4 1 0.8 1.6 0.8h5.8c-1.6,0-3 0.6-4.2 1.8l-3.8,3.8c-1.2-1-2.8-1.6-4.4-1.6 0.2-0.6 0.4-1.4 0.4-2,0-3.4-2.6-6-6-6s-6,2.6-6,6,2.6,6,6,6,0.2,0,0.4,0c-0.8,2.2-0.2,4.6 1.4,6.2l1.8 1.8H8c-1.2,0-2-0.8-2-2v-14h5.8c0.6,0,1.2-0.2 1.6-0.8Z" fill="__FILL_COLOR__"/>   <path d="M24,24c-1.2,0-2,0.8-2,2s0.8,2,2,2,2-0.8,2-2-0.8-2-2-2ZM5,20l5.4-7.2c0.4-0.6 1-0.8 1.6-0.8h5.2l-6.4,8h-5.8ZM30.8,12l6.4,8h5.8l-5.4-7.2c-0.4-0.6-1-0.8-1.6-0.8h-5.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.1,22l10.2-12.2,10.2,12.2M14.1,22h-6.1v16.3h16.3M14.1,22H5.9l6.1-8.2h8.9s-6.8,8.2-6.8,8.2ZM34.5,22h6.1v2M34.5,22h8.2l-6.1-8.2h-8.9l6.8,8.2ZM30.4,34.2l4.1,4.1,8.2-8.2M28.4,26c0,2.3-1.8,4.1-4.1,4.1s-4.1-1.8-4.1-4.1,1.8-4.1,4.1-4.1,4.1,1.8,4.1,4.1Z"/>';
    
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

module.exports = SchoolCheckAlt;
