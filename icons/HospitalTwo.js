'use strict';

var React = require('react');

function HospitalTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M32,11h8l4,10H4l4-10h8" fill="none"/>   <g>     <rect x="26" y="31" width="4" height="10" fill="__FILL_COLOR__"/>     <rect x="18" y="31" width="4" height="10" fill="__FILL_COLOR__"/>     <path d="M40,19H8c-1.2,0-2,0.8-2,2v22c0,1.2 0.8,2,2,2h8c-1.2,0-2-0.8-2-2v-14c0-1.2 0.8-2,2-2h16c1.2,0,2,0.8,2,2v14c0,1.2-0.8,2-2,2h8c1.2,0,2-0.8,2-2v-22c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M36,43H12" fill="none"/>   <path d="M32,3h-16c-1.2,0-2,0.8-2,2v16c0,1.2 0.8,2,2,2h16c1.2,0,2-0.8,2-2V5c0-1.2-0.8-2-2-2ZM27,15h-1v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h1c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M32 11H40L44 21H4L8 11H16"/><path d="M8 21H40V43H8V21Z"/><rect x="16" y="5" width="16" height="16"/><rect x="16" y="29" width="8" height="14"/><rect x="24" y="29" width="8" height="14"/><path d="M21 13H27"/><path d="M36 43H12"/><path d="M24 16L24 10"/>';
    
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

module.exports = HospitalTwo;
