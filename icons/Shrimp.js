'use strict';

var React = require('react');

function Shrimp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M26,23l-6-12" fill="none" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="4"/>   <path d="M18,4h14c3.8,0,7,3.2,7,7h0" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M45.8,39.2l-4-10c-0.2-0.8-1-1.2-1.8-1.2-0.8,0-1.6 0.4-1.8 1,0,0-2.8,5.4-7,7-4.2 1.6-10.4 0.4-14-2.6-1.2-1-1.8-2-1.8-3,0-1 0.6-2,1.8-2.8 1.8-1.4,10.4-2.6,11.8-2.6 1.6,0,5-1.2,8.4-4.6,3.6-3.6,3.6-9.2,3.6-9.4,0-1.2-0.8-2-2-2h-18.4c-0.6,0-1,0-1.6,0-2,0.2-9 1.6-13.8,7.6C0,24,0.8,32.6,7.6,39.4c4.6,4.6,10.2,7,17,7s3.2,0,4.8-0.4c7.2-1,15-4,15.4-4.2 0.6,0,1-0.6 1.2-1s0.2-1,0-1.6ZM30,14c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M20.6234 11H38.9996C38.9996 11 38.9996 16 35.9996 19C32.9996 22 30 23 29 23C28 23 18.5 24 16 26C13.5 28 12.0011 31.5 16 35C19.9989 38.5 27 40 32 38C37 36 40.0001 30 40.0001 30L44 40C44 40 36 43 28.9997 44C21.9993 45 15.0001 44 8.99972 38C2.99935 32 1.99903 24.5 6.99932 18C11.1656 12.5842 17.4139 11.3337 19.3823 11.0673C19.7947 11.0114 20.2072 11 20.6234 11Z"/><path d="M26 23L20 11"/><path d="M18 4H32C35.866 4 39 7.13401 39 11V11"/><circle cx="30" cy="16" r="2"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Shrimp;
