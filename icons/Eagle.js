'use strict';

var React = require('react');

function Eagle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M46,36.4c-0.4-1.2-0.4-3.2-0.6-5.8-0.2-3.4-0.4-7.4-1.4-12.2-1-5.4-5.6-12-12.4-14.2-4.2-1.4-10.8-1.8-18.6,4.8-3 0.6-7.6,2.8-9.6,6.8-0.8 1.8-1.4,4.6 0.6,8,0.4 0.6 0.8 0.8 1.4 1 0.6,0,1.2,0,1.6-0.4 1.4-1.2,3.6-2.4,5.2-1.8 1.4 0.4,2.2,2.4,2.6,4,0.2 0.8,0,5.6-4.8,14.4-0.6 1-0.2,2.2 0.8,2.6 0.4,0,0.6 0.2 1 0.2 0.6,0,1.2-0.4 1.6-0.8,2-3.2,5.8-6.6,8.4-7 0.8,0,1.2,0,1.8 0.4 1.4 1,3.2 1.4,4.8 1 1.6-0.4,3.6-1.4,5.2-4.6,0,0,0.4-0.6 1-0.6 0.8,0,3.4 0.2,7.6,5.8 0.6 0.8 1.6 1,2.4 0.6 0.8-0.4 1.4-1.4 1-2.4ZM23,18c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5.99968 23.0008C1.96038 15.9568 9.62382 11.8637 13.9997 11.0004C28.541 -1.84434 40.485 10.7132 41.9998 19C43.5145 27.2868 43.1582 33.8931 43.9997 37.0008C37.5368 28.2995 33.1225 29.8415 31.9997 32.0008C29.98 36.1442 26.6863 36.2519 24.9997 35.0008C20.9604 31.686 14.5242 38.2023 11.9997 42.0005C16.847 33.2992 17.5047 27.7272 16.9997 26.0008C14.98 17.7138 8.69261 20.5837 5.99968 23.0008Z"/><circle cx="23" cy="16" r="2"/>';
    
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

module.exports = Eagle;
