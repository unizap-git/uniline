'use strict';

var React = require('react');

function PowerSupply(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,36v8" fill="none"/>   <path d="M41.8,24.6l-6.6-18.6c-0.4-1.2-1.6-2-2.8-2H15.8c-1.2,0-2.4 0.8-2.8,2l-6.6,18.6c0,0.6-0.2 1,0,1.6l1.8,9.4c0.2 1.4 1.6,2.4,3,2.4h26.4c1.4,0,2.6-1,3-2.4l1.8-9.4c0-0.6,0-1,0-1.6ZM20.4,30.4c-0.4,0-0.6 0.2-1 0.2-0.6,0-1.4-0.4-1.8-1l-3-5.2c-0.6-1-0.2-2.2 0.8-2.8 1-0.6,2.2-0.2,2.8 0.8l3,5.2c0.6 1 0.2,2.2-0.8,2.8ZM26,18c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6ZM33.2,24.4l-3,5.2c-0.4 0.6-1 1-1.8 1s-0.6,0-1-0.2c-1-0.6-1.2-1.8-0.8-2.8l3-5.2c0.6-1 1.8-1.2,2.8-0.8 1 0.6 1.2 1.8 0.8,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M32.2965 6H15.7035C15.2815 6 14.9049 6.26493 14.7623 6.66214L8.09221 25.2431C8.03184 25.4113 8.01763 25.5926 8.05107 25.7681L9.84516 35.1871C9.935 35.6588 10.3474 36 10.8275 36H37.1725C37.6526 36 38.065 35.6588 38.1548 35.1871L39.9489 25.7681C39.9824 25.5926 39.9682 25.4113 39.9078 25.2431L33.2377 6.66214C33.0951 6.26493 32.7185 6 32.2965 6Z"/><path d="M24 36V44"/><path d="M24 12V18"/><path d="M16.5 23.4019L19.5 28.598"/><path d="M31.5 23.4019L28.5 28.598"/>';
    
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

module.exports = PowerSupply;
