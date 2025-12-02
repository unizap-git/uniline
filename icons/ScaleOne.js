'use strict';

var React = require('react');

function ScaleOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M18,14H5v-5l13-5h12l13,5v5h-13" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M30,2h-12c-1.2,0-2,0.8-2,2v8c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2v6c0-1.2 0.8-2,2-2h5c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5c-1.2,0-2-0.8-2-2v6c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2v6c0-1.2 0.8-2,2-2h5c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5c-1.2,0-2-0.8-2-2v6c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2v8c0,1.2 0.8,2,2,2h12c1.2,0,2-0.8,2-2V4c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   <path d="M18,10v28" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18 14L5 14L5 9L18 4L30 4L43 9L43 14L30 14"/><rect x="18" y="4" width="12" height="40"/><path d="M18 12H22"/><path d="M18 30H23"/><path d="M18 18H23"/><path d="M18 24H22"/><path d="M18 36H22"/><path d="M18 10V38"/>';
    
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

module.exports = ScaleOne;
