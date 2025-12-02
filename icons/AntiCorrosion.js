'use strict';

var React = require('react');

function AntiCorrosion(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,16c-5.2,0-22,18.4-22,22.8s3.6,5,22,5.2h0c0.6,0,1.2,0,1.8,0,14.4,0,17.8-1.4,19.2-3 0.8-0.8 1-1.8 1-2.4,0-4.4-16.4-22.8-22-22.8ZM22.6,31l-3.6,4.4c-0.4 0.4-1 0.8-1.6 0.8s-1,0-1.2-0.4c-0.8-0.8-1-2-0.2-2.8l3.6-4.4c0.8-0.8,2-1,2.8-0.2 0.8 0.8 1,2,0.2,2.8Z" fill="__FILL_COLOR__"/>   <path d="M24.4,11c1.4,0,2.4-1.2,2.4-2.4s-1.2-2.6-2.4-2.6-2.4 1.2-2.4,2.6 1.2,2.4,2.4,2.4Z" fill="__FILL_COLOR__"/>   <path d="M34,16c1.2,0,2-0.8,2-2s-0.8-2-2-2-2,0.8-2,2,0.8,2,2,2Z" fill="__FILL_COLOR__"/>   <path d="M12,21c1.2,0,2-0.8,2-2s-0.8-2-2-2-2,0.8-2,2,0.8,2,2,2Z" fill="__FILL_COLOR__"/>   <path d="M17.6,15c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6-1.6 0.6-1.6 1.6 0.6 1.6 1.6 1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M24 41.996C37.3333 42.0989 44 41.0074 44 38.7215C44 35.2928 28.4142 18.0027 24 18.0027C19.5858 18.0027 4 35.6511 4 38.7215C4 40.7685 10.6667 41.86 24 41.996Z"/><path d="M21.0601 29.6614L17.4404 34.0003"/><path d="M24.5 11.0002C25.8807 11.0002 27 9.88096 27 8.50024C27 7.11953 25.8807 6.00024 24.5 6.00024C23.1193 6.00024 22 7.11953 22 8.50024C22 9.88096 23.1193 11.0002 24.5 11.0002Z"/><path d="M34 16.0002C35.1046 16.0002 36 15.1048 36 14.0002C36 12.8957 35.1046 12.0002 34 12.0002C32.8954 12.0002 32 12.8957 32 14.0002C32 15.1048 32.8954 16.0002 34 16.0002Z"/><path d="M12 21.0002C13.1046 21.0002 14 20.1048 14 19.0002C14 17.8957 13.1046 17.0002 12 17.0002C10.8954 17.0002 10 17.8957 10 19.0002C10 20.1048 10.8954 21.0002 12 21.0002Z"/><path d="M17.5 15.0002C18.3284 15.0002 19 14.3287 19 13.5002C19 12.6718 18.3284 12.0002 17.5 12.0002C16.6716 12.0002 16 12.6718 16 13.5002C16 14.3287 16.6716 15.0002 17.5 15.0002Z"/>';
    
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

module.exports = AntiCorrosion;
