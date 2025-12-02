'use strict';

var React = require('react');

function ElectronicPen(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M18,23l8,8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,43l6-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M40.8,8.2c-3.2-3.2-8.2-3.2-11.4,0L11.2,26.6c-3.2,3.2-3.2,8.2,0,11.4 1.6 1.6,3.6,2.4,5.6,2.4s4-0.8,5.6-2.4l18.4-18.4c1.6-1.6,2.4-3.6,2.4-5.6s-0.8-4.2-2.4-5.6ZM35.8,16c-0.6 1-1.8 1.2-2.8 0.8-1-0.6-1.2-1.8-0.8-2.8 0.6-1 1.8-1.2,2.8-0.8 1 0.6 1.2 1.8 0.8,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g clip-path="url(#icon-e8d39cb07eac28b)"><rect x="35.1926" y="5.32227" width="12" height="38" rx="6" transform="rotate(45 35.1926 5.32227)"/><path d="M18 23L26 31"/><path d="M6 43L12 37"/><rect x="33.2681" y="12.3396" width="4" height="4" rx="2" transform="rotate(30 33.2681 12.3396)"/></g><defs><clipPath id="icon-e8d39cb07eac28b"><rect width="48" height="48"/></clipPath></defs>';
    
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

module.exports = ElectronicPen;
