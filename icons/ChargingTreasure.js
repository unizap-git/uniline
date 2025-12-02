'use strict';

var React = require('react');

function ChargingTreasure(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M9,38.4c-1.8,0-3.2-1.6-3-3.4l4-26.6c0.2-1.4 1.4-2.6,3-2.6h23c1.6,0,2.8 1.2,3,2.6l3.2,26.4c0.2 1.8-1.2,3.4-3,3.4" fill="none" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="4"/>   <path d="M36,28H12c-4.4,0-8,3.6-8,8s3.6,8,8,8h24c4.4,0,8-3.6,8-8s-3.6-8-8-8ZM21,38c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM35,38h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M22,12h4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9.97506 8.55657C10.1946 7.08729 11.4565 6 12.9421 6H35.9778C37.4979 6 38.7778 7.13694 38.9569 8.64644L42.102 35.1464C42.3138 36.9309 40.9199 38.5 39.1229 38.5H8.98167C7.14822 38.5 5.74362 36.8699 6.01462 35.0566L9.97506 8.55657Z"/><rect x="6" y="30" width="36" height="12" rx="6"/><rect x="19" y="34" width="4" height="4" rx="2"/><path d="M29 36H35"/><path d="M22 12H26"/>';
    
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

module.exports = ChargingTreasure;
