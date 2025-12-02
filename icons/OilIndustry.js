'use strict';

var React = require('react');

function OilIndustry(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M38,4H10c-1.2,0-2,0.8-2,2v36c0,1.2 0.8,2,2,2h28c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM29,29.2c-1.2 1.8-3.2,2.8-5.2,2.8s-4-1.4-5.2-3.4c-1-2-0.8-4.2 0.4-5.8 1.2-1.6,2.4-4.2,2.8-5.4 0.2-0.6 0.8-1.2 1.6-1.2 0.8,0,1.4 0.2 1.8 0.8 1 1.4,3.4,5.2,4.2,7.4 0.6 1.6 0.4,3.6-0.8,5Z" fill="__FILL_COLOR__"/>   <path d="M6,6h36" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,42h36" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,24h4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M38,24h4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="10" y="6" width="28" height="36"/><path d="M20.643 23.8886C22.0743 22.0081 23.1776 19.4103 23.774 18C24.8177 19.4103 27.084 22.9484 27.7997 24.8288C28.6942 27.1793 26.4578 30 23.774 30C21.0903 30 18.8538 26.2391 20.643 23.8886Z"/><path d="M6 6H42"/><path d="M6 42H42"/><path d="M6 24H10"/><path d="M38 24H42"/>';
    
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

module.exports = OilIndustry;
