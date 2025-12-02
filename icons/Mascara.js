'use strict';

var React = require('react');

function Mascara(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<rect x="28" y="16" width="12" height="28" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M14,4v24" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M20,38h-12c-1.2,0-2-0.8-2-2v8.4c0,1.2 0.8,2,2,2h12c1.2,0,2-0.8,2-2v-8.4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M20,26.4h-12c-1.2,0-2,0.8-2,2v7.6c0-1.2 0.8-2,2-2h12c1.2,0,2,0.8,2,2v-7.6c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M20,42c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M8,42c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M18,9h-8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M20,15h-12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M18,21h-8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="28" y="16" width="12" height="28"/><rect x="8" y="28" width="12" height="16"/><path d="M14 4V28"/><path d="M20 36H8"/><path d="M20 32V40"/><path d="M8 32V40"/><path d="M18 9H10"/><path d="M20 15L8 15"/><path d="M18 21H10"/>';
    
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

module.exports = Mascara;
