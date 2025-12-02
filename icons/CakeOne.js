'use strict';

var React = require('react');

function CakeOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M27,14l-18,7.8h30l-4.8-6.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M33,9l2-5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M9.6,27c-0.6 0.4-1.2 0.6-1.6 1-2.4 1.6-3.8,3.4-3.8,5.6,0,5.2,9,9.6,20,9.6s20-4.2,20-9.6-1.4-4.2-4-5.8" fill="none" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="4"/>   <rect x="9" y="22" width="30" height="12" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M9,22h31" fill="none" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="4"/>   <path d="M31,19c-3.4,0-6-2.6-6-6s2.6-6,6-6,6,2.6,6,6-2.6,6-6,6ZM31,11c-1.2,0-2,0.8-2,2s0.8,2,2,2,2-0.8,2-2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M27 14L9 21.9H39L34 15"/><circle cx="31" cy="13" r="4"/><path d="M33 9L35 4"/><path d="M9.5 26.9568C8.89836 27.2575 8.33775 27.5769 7.82243 27.913C5.41836 29.481 4 31.4118 4 33.4999C4 38.7466 12.9543 42.9999 24 42.9999C35.0457 42.9999 44 38.7466 44 33.4999C44 31.3609 42.5116 29.3869 40 27.799"/><rect x="9" y="22" width="30" height="12"/><path d="M9 22H40"/>';
    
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

module.exports = CakeOne;
