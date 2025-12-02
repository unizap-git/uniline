'use strict';

var React = require('react');

function Tape(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6,10h36" fill="none"/>   <g>     <path d="M42,8h-8.2c1.6,0,3 0.8,3.6,2.4 0.6 1.4 0.4,3-0.6,4.2l-1.6,2c-0.8 1-1.8 1.4-3 1.4H16c-1.2,0-2.4-0.6-3-1.4l-1.6-2c-1-1.2-1.2-2.8-0.6-4.2 0.6-1.4,2-2.4,3.6-2.4H6c-2.2,0-4,1.8-4,4v24c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V12c0-2.2-1.8-4-4-4ZM15,33c-3.4,0-6-2.6-6-6s2.6-6,6-6,6,2.6,6,6-2.6,6-6,6ZM33,33c-3.4,0-6-2.6-6-6s2.6-6,6-6,6,2.6,6,6-2.6,6-6,6Z" fill="__FILL_COLOR__"/>     <path d="M14.2,12l1.6,2h16.2l1.6-2H14.2s0,0,0,0Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 12C4 10.8954 4.89543 10 6 10H10H38H42C43.1046 10 44 10.8954 44 12V36C44 37.1046 43.1046 38 42 38H6C4.89543 38 4 37.1046 4 36V12Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.2701 10C12.5744 10 11.6481 11.9777 12.7336 13.2804L14.4003 15.2804C14.7803 15.7364 15.3432 16 15.9367 16H24H32.0633C32.6568 16 33.2197 15.7364 33.5997 15.2804L35.2664 13.2804C36.3519 11.9777 35.4256 10 33.7299 10H14.2701Z"/><path d="M6 10V10H10H38H42"/><path d="M33 31C35.2091 31 37 29.2091 37 27C37 24.7909 35.2091 23 33 23C30.7909 23 29 24.7909 29 27C29 29.2091 30.7909 31 33 31Z"/><path d="M15 31C17.2091 31 19 29.2091 19 27C19 24.7909 17.2091 23 15 23C12.7909 23 11 24.7909 11 27C11 29.2091 12.7909 31 15 31Z"/>';
    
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

module.exports = Tape;
