'use strict';

var React = require('react');

function Petrol(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M12,16l10-10h18" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M42,4h-3c-0.6,0-1.2 0.2-1.4 0.6l-8.4,9.4H12c-0.6,0-1 0.2-1.4 0.6l-6,6c-0.4 0.4-0.6 0.8-0.6 1.4v20c0,1.2 0.8,2,2,2h36c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM29,34.2c-1.2 1.8-3.2,2.8-5.2,2.8s-4-1.4-5.2-3.4c-1-2-0.8-4.2 0.4-5.8 1.2-1.6,2.4-4.2,2.8-5.4 0.2-0.6 0.8-1.2 1.6-1.2 0.8,0,1.4 0.2 1.8 0.8 1 1.4,3.4,5.2,4.2,7.4 0.6 1.6 0.4,3.6-0.8,5Z" fill="__FILL_COLOR__"/>   <path d="M11,8l-7,7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 42V6H39L30 16H12L6 22V42H42Z"/><path d="M12 16L22 6H40"/><path d="M20.643 28.8886C22.0743 27.0081 23.1776 24.4103 23.774 23C24.8177 24.4103 27.084 27.9484 27.7997 29.8288C28.6942 32.1793 26.4578 35 23.774 35C21.0903 35 18.8538 31.2391 20.643 28.8886Z"/><path d="M11 8L4 15"/>';
    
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

module.exports = Petrol;
