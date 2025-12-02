'use strict';

var React = require('react');

function CosmeticBrush(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M44.4,4.6c-2.6-2.6-5.6-1.4-7,0L14.8,24.4c-0.4 0.4-0.6 0.8-0.6 1.4s0,1 0.6 1.4l7,7c0.4 0.4 0.8 0.6 1.4 0.6s0,0,0,0c0.6,0,1-0.2 1.4-0.6l19.8-22.6c1.4-1.4,2.6-4.4,0-7ZM29.6,28c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-5.6-5.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l5.6,5.6c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M5.4,30.8l10.6-5,7,7-5,10.6s-5 0.8-9.2-3.6c-4.2-4.2-3.6-9.2-3.6-9.2Z" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M7,36.4l5-2.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M12.6,42l1.4-2.8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,23.4l2.8-2.4,2.8-2.4" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M30.6,24.4l-2.4,2.8-2.4,2.8" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g clip-path="url(#icon-485bcb14184981dc)"><path d="M16.0991 25.8287L38.7265 6.02967C38.7265 6.02967 40.8478 3.90835 42.9691 6.02967C45.0904 8.15099 42.9691 10.2723 42.9691 10.2723L23.1701 32.8997L16.0991 25.8287Z"/><path d="M22.4639 20.8789L28.1207 26.5358"/><path d="M5.49331 30.7782L16.0999 25.8284L23.171 32.8995L18.2212 43.5061C18.2212 43.5061 13.2715 44.2132 9.02884 39.9706C4.7862 35.7279 5.49331 30.7782 5.49331 30.7782Z"/><path d="M6.90783 36.4349L11.8576 34.3136"/><path d="M12.5653 42.0921L13.9795 39.2637"/><path d="M18.9291 23.3536L21.7575 20.8787L24.586 18.4038"/><path d="M30.5957 24.4141L28.1208 27.2425L25.646 30.0709"/></g><defs><clipPath id="icon-485bcb14184981dc"><rect width="48" height="48"/></clipPath></defs>';
    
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

module.exports = CosmeticBrush;
