'use strict';

var React = require('react');

function Consume(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M8,6h32" fill="none"/>   <path d="M42,10H6c-2.2,0-4,1.8-4,4v26c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V14c0-2.2-1.8-4-4-4ZM28.8,22.8h1.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-1.4c-0.8,3-3.2,5.4-6.4,6l3,3c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-6.2-6.2c-0.6-0.6-0.8-1.4-0.4-2.2 0.4-0.8 1-1.2 1.8-1.2h3c1.6,0,3-0.8,3.6-2.2h-6.8c-1.2,0-2-0.8-2-2s0.8-2,2-2h6.8c-0.8-1.2-2-2.2-3.6-2.2h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h12.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2.2c0.4 0.6 0.8 1.4 0.8,2.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5.9,14.9c0-1,.8-1.8,1.8-1.8h32.6c1,0,1.8.8,1.8,1.8v23.5c0,1-.8,1.8-1.8,1.8H7.7c-1,0-1.8-.8-1.8-1.8V14.9Z"/>   <path d="M9.5,7.7h29"/>   <path d="M29.4,19.2h-10.8M29.4,24.7h-10.8M24,35.3l-5.4-5.4h2.6c2.9,0,5.4-2.4,5.4-5.4s-2.4-5.4-5.4-5.4"/>';
    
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

module.exports = Consume;
