'use strict';

var React = require('react');

function Expenses(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M31,34h12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M38,39l5-5-5-5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M43,26V10c0-1.6-1.4-3-3-3H8c-1.6,0-3 1.4-3,3v28c0,1.6 1.4,3,3,3h20.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M26.2,14.8h-12.4M26.2,21h-12.4M20,33.2l-6.2-6.2h3c3.4,0,6.2-2.8,6.2-6.2s-2.8-6.2-6.2-6.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M30.7,33.6h11.5"/>   <path d="M37.4,38.4l4.8-4.8-4.8-4.8"/>   <path d="M42.2,25.9v-15.4c0-1.6-1.3-2.9-2.9-2.9H8.6c-1.6,0-2.9,1.3-2.9,2.9v26.9c0,1.6,1.3,2.9,2.9,2.9h19.7"/>   <path d="M25.8,16.5h-11.5M25.8,22.3h-11.5M20.1,33.6l-5.7-5.7h2.8c3.1,0,5.7-2.6,5.7-5.7s-2.6-5.7-5.7-5.7"/>';
    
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

module.exports = Expenses;
