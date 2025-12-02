'use strict';

var React = require('react');

function FullDressLonguette(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M20,4v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M28,4v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M42.2,43l-10.2-19.6v-2.6c0,1.2-0.8,2-2,2h-12c-1.2,0-2-0.8-2-2v2.4l-10.8,19.6c-0.4 0.6-0.4 1.4,0,2,0.4 0.6 1 1 1.8 1h33.6c0.8,0,1.4-0.4 1.8-1 0.4-0.6 0.4-1.4,0-2Z" fill="__FILL_COLOR__"/>     <path d="M18,19h12c1.2,0,2,0.8,2,2v-2.6l3.8-7.6c0.4-0.6 0.2-1.4,0-2-0.4-0.6-1-1-1.8-1H14c-0.6,0-1.4 0.4-1.8 1-0.4 0.6-0.4 1.4,0,2l3.8,7.6v2.6c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M18,19v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M30,19v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18 18L14 10H34L30 18V24L40.5 44H7L18 24V18Z"/><path d="M20 4V10"/><path d="M28 4V10"/><path d="M18 21L30 21"/><path d="M18 19V23"/><path d="M30 19V23"/>';
    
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

module.exports = FullDressLonguette;
