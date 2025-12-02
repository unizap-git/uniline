'use strict';

var React = require('react');

function CableCar(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43.4,27.4l-5-11c-0.6-1.4-2-2.4-3.6-2.4H13.2c-1.6,0-3 1-3.6,2.4l-5,11c-0.4 1-0.4,2.2,0,3.4l5,11c0.6 1.4,2,2.4,3.6,2.4h21.4c1.6,0,3-1,3.6-2.4l5-11c0.4-1 0.4-2.2,0-3.4ZM20,33c0,1.2-0.8,2-2,2h-10c-1.2,0-2-0.8-2-2s0.8-2,2-2h8v-6h-7c-1.2,0-2-0.8-2-2s0.8-2,2-2h9c1.2,0,2,0.8,2,2v10ZM40,34h-15c-1.2,0-2-0.8-2-2v-9c0-1.2 0.8-2,2-2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2h-12v5h13c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M38,4s-9.4,3.6-17.4,4.4c-8,0.8-12.6 0.6-12.6 0.6" fill="none"/>   <path d="M26,8v8l-9-7" fill="none"/>   <path d="M9,37.6c-0.8,0-1.4-0.4-1.8-1.2l-2.6-5.6c-0.4-1-0.4-2.2,0-3.4l4.2-9.2c0.4-1 1.6-1.4,2.6-1 1 0.4 1.4 1.6 1,2.6l-4.2,9.2,2.6,5.6c0.4 1,0,2.2-1,2.6-0.2,0-0.6,0-0.8,0Z" fill="__FILL_COLOR__"/>   <path d="M39,37.6c-0.2,0-0.6,0-0.8,0-1-0.4-1.4-1.6-1-2.6l2.6-5.6-4.2-9.2c-0.4-1,0-2.2 1-2.6 1-0.4,2.2,0,2.6 1l4.2,9.2c0.4 1 0.4,2.2,0,3.4l-2.6,5.6c-0.4 0.8-1 1.2-1.8 1.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13.2797 42C12.4996 42 11.7907 41.5464 11.4637 40.8381L6.38682 29.8381C6.14138 29.3063 6.14138 28.6937 6.38682 28.1619L11.4637 17.1619C11.7907 16.4536 12.4996 16 13.2797 16L34.7203 16C35.5004 16 36.2093 16.4536 36.5363 17.1619L41.6132 28.1619C41.8586 28.6937 41.8586 29.3063 41.6132 29.8381L36.5363 40.8381C36.2093 41.5464 35.5004 42 34.7203 42L13.2797 42Z"/><path d="M9 23L18 23L18 33L8 33"/><path d="M39 23L25 23L25 32L40 32"/><path d="M37.9993 4C37.9993 4 28.5 7.5 20.5641 8.39392C12.6282 9.28784 7.99988 9 7.99988 9"/><path d="M26 8V16L17 9"/><path d="M10.6154 19L6.38682 28.1619C6.14138 28.6937 6.14138 29.3063 6.38682 29.8381L9 35.5"/><path d="M37.3848 19L41.6133 28.1619C41.8588 28.6937 41.8588 29.3063 41.6133 29.8381L39.0002 35.5"/>';
    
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

module.exports = CableCar;
