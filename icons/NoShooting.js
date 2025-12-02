'use strict';

var React = require('react');

function NoShooting(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15,12l3-6h12l3,6H15Z" fill="none"/>   <g>     <path d="M25,21.2c-0.4,0-0.6,0-1,0-3.4,0-6,2.6-6,6s0.6,2.8 1.4,3.8l5.6-9.8Z" fill="__FILL_COLOR__"/>     <path d="M23,32.8c0.4,0,0.6,0,1,0,3.4,0,6-2.6,6-6s-0.6-2.8-1.4-3.8l-5.6,9.8Z" fill="__FILL_COLOR__"/>     <path d="M41,10H7c-2.8,0-5,2.2-5,4.8v24.4c0,2.6,2.2,4.8,5,4.8h34c2.8,0,5-2.2,5-4.8V14.8c0-2.6-2.2-4.8-5-4.8ZM24,37c-1.6,0-3-0.4-4.4-1-0.2,0-0.4,0-0.6-0.2,0,0-0.2-0.2-0.4-0.4-2.8-1.8-4.6-4.8-4.6-8.4,0-5.6,4.4-10,10-10s3 0.4,4.4 1c0,0,0.4,0,0.6,0,0,0,0.2 0.2 0.4 0.4,2.8 1.8,4.6,4.8,4.6,8.4,0,5.6-4.4,10-10,10Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 12L18 6H30L33 12H15Z"/><path d="M41 12H7C5.34315 12 4 13.2536 4 14.8V39.2C4 40.7464 5.34315 42 7 42H41C42.6569 42 44 40.7464 44 39.2V14.8C44 13.2536 42.6569 12 41 12Z"/><path d="M28 20L20 34"/><circle cx="24" cy="27" r="8"/>';
    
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

module.exports = NoShooting;
