'use strict';

var React = require('react');

function HdmiCable(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,12H6c-2.2,0-4,1.8-4,4v8.6c0,1.4 0.8,2.8,2,3.6 1 0.6,2.4,2,2.8,4.2 0.4,2,2.2,3.6,4.2,3.6h26c2,0,3.8-1.6,4.2-3.6 0.4-2.2 1.8-3.4,2.8-4.2 1.2-0.8,2-2.2,2-3.6v-8.6c0-2.2-1.8-4-4-4ZM27,18h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM19,18h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM9,20c0-1.2 0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2c-1.2,0-2-0.8-2-2ZM36,28c0,1.2-0.8,2-2,2H14c-1.2,0-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v1h3v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h3v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v3ZM37,22h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 16C4 14.8954 4.89543 14 6 14H42C43.1046 14 44 14.8954 44 16V24.6459C44 25.4637 43.4982 26.2019 42.8208 26.6601C41.6014 27.4852 39.7937 29.1491 39.1982 32.0119C38.9732 33.0933 38.1046 34 37 34H11C9.89543 34 9.02678 33.0933 8.80182 32.0119C8.20628 29.1491 6.39864 27.4852 5.17918 26.6601C4.50184 26.2019 4 25.4637 4 24.6459V16Z"/><path d="M14 28H34"/><path d="M14 28V25"/><path d="M21 28V25"/><path d="M27 28V25"/><path d="M34 28V25"/><path d="M11 20H13"/><path d="M19 20H21"/><path d="M27 20H29"/><path d="M35 20H37"/>';
    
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

module.exports = HdmiCable;
