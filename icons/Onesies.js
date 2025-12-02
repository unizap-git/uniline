'use strict';

var React = require('react');

function Onesies(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M34,36c-0.8,0-7 0.4-7,8s-0.8,2-2,2h2c5.2,0,9-3.8,9-9v-3c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M21,44c0-7.8-6.2-8-7-8-1.2,0-2-0.8-2-2v3c0,5.2,3.8,9,9,9h2c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M23,46h2c-0.4,0-0.8,0-1-0.4-0.2,0-0.6 0.4-1 0.4Z" fill="__FILL_COLOR__"/>     <path d="M45.2,9.4c-6.4-4.2-13.4-6.4-21.2-6.4C12.4,3,4.8,7.8,2.8,9.4c-0.6 0.4-1 1.4-0.8,2.2l3,10c0.2 0.8 1 1.4,2,1.4h5v11c0-1.2 0.8-2,2-2,3,0,7.8 1.6,10,6.6,2.2-5,7-6.6,10-6.6s2,0.8,2,2v-11h5c0.8,0,1.6-0.6,2-1.4l3-10c0.2-0.8,0-1.8-0.8-2.2ZM24,15c-4.4,0-8-3.6-8-8s0-1.4 0.2-2c0.2-1 1.4-1.8,2.4-1.4 1 0.2 1.8 1.4 1.4,2.4,0,0.4,0,0.6,0,1,0,2.2 1.8,4,4,4s4-1.8,4-4,0-0.6,0-1c-0.2-1 0.4-2.2 1.4-2.4 1-0.2,2.2 0.4,2.4 1.4,0,0.6 0.2 1.4 0.2,2,0,4.4-3.6,8-8,8Z" fill="__FILL_COLOR__"/>   </g>   <path d="M36,9c-0.2,0-0.4,0-0.6,0-7.2-2.4-15.6-2.4-22.8,0-1 0.4-2.2,0-2.6-1.2-0.4-1,0-2.2 1.2-2.6,8-2.8,17.4-2.8,25.4,0,1 0.4 1.6 1.6 1.2,2.6-0.2 0.8-1 1.4-1.8 1.4Z" fill="__FILL_COLOR__"/>   <path d="M14,39c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M34,39c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M27,46h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 21L4 11C5.83333 9.66667 13 5 24 5C35 5 42 9.66667 44 11L41 21H34V37C34 41 31 44 27 44H21C17 44 14 41 14 37V21H7Z"/><path d="M34 34C34 34 25 34 25 44"/><path d="M14 34C14 34 23 34 23 44"/><path d="M29.811 5.5C29.9344 5.97943 30 6.48205 30 7C30 10.3137 27.3137 13 24 13C20.6863 13 18 10.3137 18 7C18 6.48205 18.0656 5.97943 18.189 5.5"/><path d="M35.9997 6.98996C32.8112 5.88268 28.7837 5 23.9997 5C19.2157 5 15.1568 5.88268 11.9463 6.98996"/><path d="M14 31C14 31 14 35.875 14 37"/><path d="M34 31C34 31 34 35.875 34 37"/><path d="M21 44C25 44 24 44 27 44"/>';
    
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

module.exports = Onesies;
