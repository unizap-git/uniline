'use strict';

var React = require('react');

function IncomeOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M35,38l-5-5,5-5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M43,38l-5-5,5-5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M43,22v-13c0-1.2-0.8-2-2-2H7c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h21.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24.8,15h-12.4M24.8,21.2h-12.4M18.6,33.4l-6.2-6.2h3c3.4,0,6.2-2.8,6.2-6.2s-2.8-6.2-6.2-6.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M34.7,37.6l-4.9-4.9,4.9-4.9"/>   <path d="M42.4,37.6l-4.9-4.9,4.9-4.9"/>   <path d="M42.4,22.1v-12.6c0-1.1-.9-1.9-1.9-1.9H7.5c-1.1,0-1.9.9-1.9,1.9v29.1c0,1.1.9,1.9,1.9,1.9h20.8"/>   <path d="M25.1,15.3h-11.8M25.1,21.2h-11.8M19.2,32.7l-5.8-5.8h2.8c3.2,0,5.8-2.6,5.8-5.8s-2.6-5.8-5.8-5.8"/>';
    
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

module.exports = IncomeOne;
