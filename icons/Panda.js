'use strict';

var React = require('react');

function Panda(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42.8,8.2c-1.8-1.8-4.6-2.8-7.6-2.8-2.8,0-5.4 1.2-7.2,2.8-1.2-0.2-2.6-0.4-3.8-0.4s-2.6,0-3.8 0.4c-4-3.8-11.2-3.8-14.8,0-3.6,3.6-3.6,9.2-0.4,13.2-0.6 1.8-0.8,3.6-0.8,5.4,0,10.4,9,19,20,19s20-8.6,20-19-0.4-3.8-0.8-5.4c3.2-4,3.2-9.8-0.4-13.2ZM6.8,17.2c-0.8-2.2-0.4-4.6 1.2-6.2 1.6-1.6,4.6-2,7.2-1.2-3.4 1.6-6.4,4.2-8.4,7.2ZM15.4,30.4c-2.8-0.8-4.2-3.8-3.2-7 0.8-3.2,3.6-5.2,6.4-4.6 1.4 0.4,2.6 1.4,3,2.8 0.6 1.2 0.6,2.8,0,4.2-0.4 1.4-1.2,2.8-2.2,3.6-1 0.8-2,1-3 1s-0.8,0-1.2,0ZM31.8,35.8c-0.2 0.6-1.2,2.6-3.4,3.2-0.8 0.2-2,0.2-3.6-0.6-1 0.6-1.8 0.6-2.4 0.6s-0.8,0-1,0c-2.2-0.6-3.2-2.6-3.4-3.2-0.4-1,0-2.2 1.2-2.6 1-0.4,2.2,0,2.6 1.2,0,0.4 0.4 0.6 0.6 0.8,0,0,0.6,0,1.2-0.6 0.8-0.6 1.8-0.6,2.6,0,0.6 0.6 1 0.6 1.2 0.6,0,0,0.4-0.4 0.6-0.8 0.4-1 1.6-1.6,2.6-1.2 1 0.4 1.6 1.6 1.2,2.6ZM32.4,30.4c-0.4,0-0.8,0-1.2,0-1,0-2-0.4-3-1-1-0.8-1.8-2.2-2.2-3.6-0.4-1.4-0.4-3,0-4.2 0.6-1.4 1.8-2.4,3-2.8 1.4-0.4,2.8,0,4.2 1 1 0.8 1.8,2.2,2.2,3.6 0.8,3.2-0.6,6.4-3.2,7ZM41,17.2c-2-3-4.8-5.6-8.2-7.2 0.8-0.2 1.6-0.4,2.4-0.4 1.8,0,3.6 0.6,4.6 1.6 1.6 1.6,2,4,1.2,6.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<ellipse cx="24" cy="27" rx="18" ry="17"/><ellipse cx="16.9333" cy="24.6402" rx="3" ry="4" transform="rotate(15 16.9333 24.6402)"/><ellipse rx="3" ry="4" transform="matrix(-0.965926 0.258819 0.258819 0.965926 30.9329 24.6402)"/><path d="M40.9995 20.999C44.1237 17.8748 44.4376 12.7804 41.3134 9.65616C38.1892 6.53196 32.124 6.87507 28.9998 9.99927"/><path d="M7 20.9995C3.87581 17.8753 3.53224 12.7807 6.65644 9.65655C9.78063 6.53236 15.8758 6.87532 19 9.99951"/><path d="M20 35C20.5 36.2935 22.2 38.2769 25 35.8623C27.8 38.2769 29.5 36.2935 30 35"/>';
    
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

module.exports = Panda;
