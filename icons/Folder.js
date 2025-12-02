'use strict';

var React = require('react');

function Folder(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M39,2H9c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h30c2.2,0,4-1.8,4-4V6c0-2.2-1.8-4-4-4ZM26,37h-10c-1.2,0-2-0.8-2-2s0.8-2,2-2h10c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM14,29c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2ZM42,5.6c-1.2,4-5,10.8-12,13.4-0.4,2.8-3,5-6,5s-5.4-2.2-6-5c-7-2.6-10.8-9.4-12-13.4-0.4-1 0.4-2.2 1.4-2.4 1-0.4,2.2 0.4,2.4 1.4,0,0.4,2.4,7.8,9,10.6 1-1.8,3-3,5.2-3s4.2 1.2,5.2,3c6.6-2.8,8.8-10.2,9-10.6 0.4-1 1.4-1.6,2.4-1.4 1 0.4 1.6 1.4 1.4,2.4Z" fill="__FILL_COLOR__"/>   <path d="M15,4h-6c-1.2,0-2,0.8-2,2v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M33,4h6c1.2,0,2,0.8,2,2v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 6C7 4.89543 7.89543 4 9 4H39C40.1046 4 41 4.89543 41 6V42C41 43.1046 40.1046 44 39 44H9C7.89543 44 7 43.1046 7 42V6Z"/><path d="M16 29H20"/><path d="M16 35H26"/><path d="M8 5C8 5 11.7647 18 24 18C36.2353 18 40 5 40 5"/><circle cx="24" cy="18" r="4"/><path d="M15 4H9C7.89543 4 7 4.89543 7 6V12"/><path d="M33 4H39C40.1046 4 41 4.89543 41 6V12"/>';
    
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

module.exports = Folder;
