'use strict';

var React = require('react');

function Popcorn(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M40.6,15.8c-0.4-0.4-1-0.8-1.6-0.8H7c-0.6,0-1.2 0.2-1.6 0.8-0.4 0.4-0.6 1-0.4 1.6l5.4,23.8c0.4 1.8 0.6,3 1.8,3.8 1 0.8,2.2 0.8,4.2 0.8h2.8c-1,0-2-0.8-2-2l-1-27c0-1.2 0.8-2,2-2,1.2,0,2,0.8,2,2l1,27c0,1.2-0.8,2-2,2,0,0,0,0,0,0h8s0,0,0,0c-1.2,0-2-1-2-2l1-27c0-1.2 1-2,2-2,1.2,0,2,1,2,2l-1,27c0,1-1,2-2,2h2.8c1.8,0,3,0,4.2-0.8 1.2-0.8 1.4-2.2 1.8-3.8l5.4-23.8c0-0.6,0-1.2-0.4-1.6Z" fill="__FILL_COLOR__"/>   <path d="M31,44H15" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M31,17H15" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M11,17s-1-3 0.4-4.6,4.6-1,4.6-1c0,0,0-3,2-4s5 0.4,5 0.4c0,0,2-3.4,5-2.4,3 0.8,3,4.6,3,4.6,0,0,2.4,0,4,2,1.6,2,0,5,0,5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33.6961 40.8677L39 17H7L12.3039 40.8677C12.6376 42.3694 12.8045 43.1202 13.3529 43.5601C13.9013 44 14.6704 44 16.2087 44H29.7913C31.3296 44 32.0987 44 32.6471 43.5601C33.1955 43.1202 33.3624 42.3694 33.6961 40.8677Z"/><path d="M27 44L28 17"/><path d="M19 44L18 17"/><path d="M31 44H15"/><path d="M31 17H15"/><path d="M11.0004 16.9999C11.0004 16.9999 10.0004 13.9999 11.5004 12.4999C13.0004 10.9999 16.0004 11.4999 16.0004 11.4999C16.0004 11.4999 16.0004 8.4999 18.0004 7.4999C20.0004 6.4999 23.0004 7.99988 23.0004 7.99988C23.0004 7.99988 25.0004 4.64271 28.0004 5.49992C31.0004 6.35713 31.0004 9.99994 31.0004 9.99994C31.0004 9.99994 33.5004 9.99998 35.0004 11.9999C36.5004 13.9999 35.0004 16.9999 35.0004 16.9999"/>';
    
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

module.exports = Popcorn;
