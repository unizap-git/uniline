'use strict';

var React = require('react');

function Bedside(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M44,16H4c-1.2,0-2,0.8-2,2v24c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-24c0-1.2-0.8-2-2-2ZM26,38h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM26,26h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M8,42v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M40,42v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,18v-8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,10h-16" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="18" width="40" height="12"/><rect x="4" y="30" width="40" height="12"/><path d="M22 24H26"/><path d="M22 36H26"/><path d="M8 42V46"/><path d="M40 42V46"/><path d="M24 18V10"/><path d="M32 10H16"/>';
    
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

module.exports = Bedside;
