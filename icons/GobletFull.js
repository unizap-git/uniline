'use strict';

var React = require('react');

function GobletFull(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,44H13" fill="none"/>   <path d="M23,28v16" fill="none"/>   <path d="M36,9.4c-1.2-3.8-3.2-6.6-3.2-6.6-0.4-0.6-1-0.8-1.6-0.8H15c-0.6,0-1.2 0.4-1.6 0.8,0,0-1.8,2.4-3,6-0.8,2.4-1.4,4.8-1.4,7.2s0.4,4.2 1.4,6.2c2.4,4.8,7.2,7.8,12.6,7.8s10.6-3.4,12.8-8.4c0.8-1.8 1.2-3.6 1.2-5.6s-0.4-4.2-1-6.6ZM35.8,17.8c-0.2,0-3.6 1.4-7.4 1.4s-4.4-0.4-6.4-1.6c-4-2.4-10.2,0-10.2,0-1 0.4-2.2,0-2.6-1-0.4-1,0-2.2 1-2.6 0.4,0,8-3.4,13.8,0,4,2.4,10.2,0,10.2,0,1-0.4,2.2,0,2.6 1s0,2.2-1,2.6Z" fill="__FILL_COLOR__"/>   <path d="M34,22.8c-0.2,0-0.6,0-0.8,0-1-0.4-1.4-1.6-1-2.6 0.6-1.2 0.8-2.6 0.8-4s-0.4-3.4-1-5.2c-0.4-1 0.2-2.2 1.2-2.6 1-0.4,2.2 0.2,2.6 1.2 0.8,2.2 1,4.4 1,6.6s-0.4,3.8-1.2,5.6c-0.4 0.8-1 1.2-1.8 1.2Z" fill="__FILL_COLOR__"/>   <path d="M12.2,23.2c-0.8,0-1.4-0.4-1.8-1.2-1-2-1.4-4-1.4-6.2s0.4-4.8 1.4-7.2c0.4-1 1.6-1.6,2.6-1.2 1 0.4 1.6 1.6 1.2,2.6-0.8,2-1,4-1,5.8s0.4,3 1,4.4c0.4 1,0,2.2-1,2.6-0.2,0-0.6 0.2-0.8 0.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33 44H23H13"/><path d="M23 28V44"/><path d="M35 16C35 17.6751 34.6432 19.2839 34 20.7491C32.1475 24.9696 27.9194 28 23 28C18.2583 28 14.159 25.2498 12.21 21.2576C11.435 19.6699 11 17.8857 11 16C11 13.6271 11.5331 11.3874 12.21 9.5C13.3874 6.21729 15 4 15 4H31C31 4 32.8152 6.49591 34 10.1121C34.574 11.8639 35 13.8787 35 16Z"/><path d="M35 15.9998C35 15.9998 28 18.9998 23 15.9998C18 12.9998 11 15.9998 11 15.9998"/><path d="M34 10.1123C34.574 11.8642 35 13.8789 35 16.0002C35 17.6754 34.6432 19.2841 34 20.7494"/><path d="M12.21 9.5C11.5331 11.3874 11 13.6271 11 16C11 17.8857 11.435 19.6699 12.21 21.2576"/>';
    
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

module.exports = GobletFull;
