'use strict';

var React = require('react');

function PassportOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M13,40h-4c-1.2,0-2-0.8-2-2V6c0-1.2 0.8-2,2-2h20c1.2,0,2,0.8,2,2v4" fill="none" stroke-miterlimit="2"/>   <g>     <path d="M30,32.2c1-0.6 1.6-1.2,2.2-2.2-0.4,0-0.8 0.2-1.2 0.4-0.6 0.4-0.8 1-1 1.8Z" fill="__FILL_COLOR__"/>     <path d="M39,8H15c-2.2,0-4,1.8-4,4v30c0,2.2 1.8,4,4,4h24c2.2,0,4-1.8,4-4V12c0-2.2-1.8-4-4-4ZM27,37c-5.6,0-10-4.4-10-10s4.4-10,10-10,10,4.4,10,10-4.4,10-10,10Z" fill="__FILL_COLOR__"/>     <path d="M28,26c-1,0-2-0.8-2-2s0.8-2,2-2,0.6-0.4 0.8-1c-0.6,0-1.2-0.4-1.8-0.4-3.4,0-6,2.6-6,6s0,1 0.2 1.6c0.6-0.4 1-1 1-1.6,0-1 0.8-2,2-2s2,0.8,2,2c0,1.8-1.2,3.6-2.6,4.8 0.8 0.6 1.6 1,2.6 1.2,0-2,1.2-4.2,2.8-5.4 1.4-1,3-1.4,4.2-1.4,0-0.8-0.4-1.8-1-2.4-0.8 1.4-2,2.4-4,2.4Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13 40L9 40C7.89543 40 7 39.1046 7 38L7 6C7 4.89543 7.89543 4 9 4L29 4C30.1046 4 31 4.89543 31 6L31 10"/><rect x="13" y="44" width="34" height="28" rx="2" transform="rotate(-90 13 44)"/><circle cx="27" cy="27" r="8"/><path d="M34.9998 28C34.9998 28 32 27.5 29.9995 29C27.999 30.5 27.401 34.1025 27.9999 35"/><path d="M24 27C24 29 22 31 20 31"/><path d="M31 20C31 20 31 24 28 24"/>';
    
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

module.exports = PassportOne;
