'use strict';

var React = require('react');

function LightHouse(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M6,44h36" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M17,20h14" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,9l2,11h6l2-11" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,12l-3-3-5-5-5,5-3,3" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M37,7l3-3" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M11,7l-3-3" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M37,19l3,3" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M11,19l-3,3" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M38,13h4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M10,13h-4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M31,19.8c0-1-1-1.8-2-1.8h-10c-1,0-1.8 0.8-2,1.8l-3,24c0,0.6,0,1.2 0.4 1.6 0.4 0.4 1 0.6 1.4 0.6h16c0.6,0,1.2-0.2 1.6-0.6 0.4-0.4 0.6-1 0.4-1.6l-3-24ZM18,26h12c1.2,0,2,0.8,2,2s-0.8,2-2,2h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM31,38h-14c-1.2,0-2-0.8-2-2s0.8-2,2-2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M29,20l3,24" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,20l-3,24" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 44H42"/><path d="M17 20H31"/><path d="M19 20H24H29L32 44H16L19 20Z"/><path d="M19 9L21 20H27L29 9"/><path d="M32 12L29 9L24 4L19 9L16 12"/><path d="M37 7L40 4"/><path d="M11 7L8 4"/><path d="M37 19L40 22"/><path d="M11 19L8 22"/><path d="M38 13H42"/><path d="M10 13H6"/><path d="M18 28L30 28"/><path d="M17 36H31"/><path d="M29 20L32 44"/><path d="M19 20L16 44"/>';
    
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

module.exports = LightHouse;
