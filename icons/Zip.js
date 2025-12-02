'use strict';

var React = require('react');

function Zip(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,24h-1v0.4c0,0,0.4 0.4 1 0.4s1-0.4 1-0.4-0.4-0.4-1-0.4Z" fill="__FILL_COLOR__"/>   <path d="M44.2,10.8L24.8,3.2c-0.4,0-1,0-1.4,0L3.8,10.8c-1.2 0.4-1.8 1.6-1.8,2.8v28.4c0,1.6 1.4,3,3,3h38c1.6,0,3-1.4,3-3V13.6c0-1.2-0.8-2.4-1.8-2.8ZM18,30c1.2,0,2,0.8,2,2s-0.8,2-2,2h-6c-0.8,0-1.4-0.4-1.8-1-0.4-0.6-0.4-1.4,0-2l4.2-7h-2.4c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c0.8,0,1.4 0.4 1.8 1 0.4 0.6 0.4 1.4,0,2l-4.2,7h2.4ZM26,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10ZM33,29c-0.4,0-0.6,0-1,0v3c0,1.2-0.8,2-2,2s-2-0.8-2-2v-9.8h0c0-1.4 0.8-2.2,2-2.2s0,0,0,0c0,0,0,0,0,0h2.6c2.8,0,5,2,5,4.4s-2.2,4.4-5,4.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M4.62861 12.7486L24 5L43.3714 12.7486C43.751 12.9004 44 13.2681 44 13.677V42C44 42.5523 43.5523 43 43 43H5C4.44772 43 4 42.5523 4 42V13.677C4 13.2681 4.24895 12.9004 4.62861 12.7486Z"/><path d="M24 22V32"/><path fill-rule="evenodd" clip-rule="evenodd" d="M33 27C34.6569 27 36 25.8807 36 24.5C36 23.1193 34.6569 22 33 22C32.1 22 31.2 22 30.3 22C30.1343 22 30 22.1343 30 22.3C30 23.0333 30 23.7667 30 24.5C30 25.8807 31.3431 27 33 27Z"/><path d="M30 22V32"/><path d="M12 22H18.0046L12 31.9993H18.0046"/>';
    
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

module.exports = Zip;
