'use strict';

var React = require('react');

function UsbMicroTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M35,17H13v4h1c0-1.2 0.8-2,2-2s2,0.8,2,2h1c0-1.2 0.8-2,2-2s2,0.8,2,2h2c0-1.2 0.8-2,2-2s2,0.8,2,2h1c0-1.2 0.8-2,2-2s2,0.8,2,2h1v-4Z" fill="__FILL_COLOR__"/>     <path d="M41,13h-4c1.2,0,2,0.8,2,2v8c0,1.2-0.8,2-2,2H11c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h-4c-2.8,0-5,2.2-5,5v6.2c0,1 0.2 1.8 0.8,2.6l3.6,5.8c1 1.4,2.6,2.4,4.2,2.4h26.6c1.8,0,3.4-0.8,4.2-2.4l3.6-5.8c0.4-0.8 0.8-1.8 0.8-2.6v-6.2c0-2.8-2.2-5-5-5Z" fill="__FILL_COLOR__"/>   </g>   <path d="M8,15h32" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 18C4 16.3431 5.34315 15 7 15H41C42.6569 15 44 16.3431 44 18V24.1396C44 24.7019 43.842 25.2528 43.544 25.7296L39.8813 31.59C39.333 32.4671 38.3716 33 37.3373 33H10.6627C9.62837 33 8.66696 32.4671 8.11875 31.59L4.456 25.7296C4.15801 25.2528 4 24.7019 4 24.1396V18Z"/><path d="M11 15H37V23H11V15Z"/><path d="M21 23V21"/><path d="M27 23V21"/><path d="M32 23V21"/><path d="M16 23V21"/><path d="M8 15L40 15"/>';
    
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

module.exports = UsbMicroTwo;
