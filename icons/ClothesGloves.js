'use strict';

var React = require('react');

function ClothesGloves(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M35,27v-10M35,17v-5c0-3.8,0-5.6-1.2-6.8-1.2-1.2-3-1.2-6.8-1.2h-12c-3.8,0-5.6,0-6.8 1.2-1.2 1.2-1.2,3-1.2,6.8v32h28v-7s7,0,7-6v-8c0-6-7-6-7-6Z" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M35,17v-5c0-3.8,0-5.6-1.2-6.8s-2-1-3.8-1.2v18c0,1.2-0.8,2-2,2s-2-0.8-2-2V4h-3v18c0,1.2-0.8,2-2,2s-2-0.8-2-2V4h-3v18c0,1.2-0.8,2-2,2s-2-0.8-2-2V4c-1.8,0-3 0.4-3.8 1.2-1.2 1.2-1.2,3-1.2,6.8v32h28v-7s7,0,7-6v-8c0-6-7-6-7-6Z" fill="__FILL_COLOR__"/>   <path d="M12,4h18" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M27 4H15C11.2288 4 9.34315 4 8.17157 5.17157C7 6.34315 7 8.22876 7 12V44H35V37C35 37 42 37 42 31V23C42 17 35 17 35 17V12C35 8.22876 35 6.34315 33.8284 5.17157C32.6569 4 30.7712 4 27 4Z"/><path d="M35 27V17M35 17V12C35 8.22876 35 6.34315 33.8284 5.17157C32.6569 4 30.7712 4 27 4H15C11.2288 4 9.34315 4 8.17157 5.17157C7 6.34315 7 8.22876 7 12V44H35V37C35 37 42 37 42 31C42 29 42 26 42 23C42 17 35 17 35 17Z"/><path d="M14 22V4"/><path d="M21 22V4"/><path d="M28 22V4"/><path d="M12 4H30"/>';
    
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

module.exports = ClothesGloves;
