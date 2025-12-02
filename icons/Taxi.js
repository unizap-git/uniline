'use strict';

var React = require('react');

function Taxi(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M18,11h12l-1-5c0-0.6-0.6-1-1.2-1h-7.6c-0.6,0-1 0.4-1.2 1l-1,5Z" fill="none"/>   <path d="M41.6,20.6l-2-7c-0.6-2.8-3-4.6-5.8-4.6H14.2c-2.8,0-5.2,2-5.8,4.6l-2,7c-2.6 1.4-4.4,4-4.4,7.2v7.2c0,2.8,2.2,5,5,5h0c0.4,2.8,3,5,6,5s5.4-2.2,6-5h10.2c0.4,2.8,3,5,6,5s5.4-2.2,6-5h0c2.8,0,5-2.2,5-5v-7.2c0-3-1.6-5.8-4.4-7ZM13.6,33c-1.4,0-2.4-1.2-2.4-2.4s1.2-2.4,2.4-2.4,2.4 1.2,2.4,2.4-1.2,2.4-2.4,2.4ZM15,25c-1.2,0-2-0.8-2-2s0.8-2,2-2h18c1.2,0,2,0.8,2,2s-0.8,2-2,2H15ZM34.4,33c-1.4,0-2.4-1.2-2.4-2.4s1.2-2.4,2.4-2.4,2.4 1.2,2.4,2.4-1.2,2.4-2.4,2.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 35V27.7097C4 25.4363 5.28486 23.3581 7.3186 22.3422L8.00053 22.0015L10.3105 14.0919C10.7326 12.2812 12.3467 11 14.206 11H33.8943C35.7675 11 37.3899 12.3 37.7981 14.1282L40.0031 22.0015L40.6834 22.3416C42.716 23.358 44 25.4355 44 27.7081V35C44 36.6569 42.6569 38 41 38H39.0031V39C39.0031 41.2091 37.2123 43 35.0031 43C32.7909 43 31 41.2091 31 39V38H17V39.0003C17 41.2093 15.2093 43 13.0003 43C10.7913 43 9.00053 41.2093 9.00053 39.0003V38H7C5.34315 38 4 36.6569 4 35Z"/><path d="M13.5 33C14.8807 33 16 31.8807 16 30.5C16 29.1193 14.8807 28 13.5 28C12.1193 28 11 29.1193 11 30.5C11 31.8807 12.1193 33 13.5 33Z"/><path d="M34.5 33C35.8807 33 37 31.8807 37 30.5C37 29.1193 35.8807 28 34.5 28C33.1193 28 32 29.1193 32 30.5C32 31.8807 33.1193 33 34.5 33Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M18 11H30L29.0088 6.04409C28.8868 5.43404 28.3998 5 27.8374 5H20.1626C19.6002 5 19.1132 5.43404 18.9912 6.04409L18 11Z"/><path d="M15 23H33"/>';
    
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

module.exports = Taxi;
