'use strict';

var React = require('react');

function Train(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M37,40H11c-2.2,0-4-1.8-4-4V8.8c0-1.8 1-3.2,2.4-4,2.2-1,6.8-2.8,14.6-2.8s12.6 1.8,14.6,2.8c1.4 0.8,2.4,2.2,2.4,4v27.2c0,2.2-1.8,4-4,4ZM24,6c-7,0-11 1.6-12.8,2.4,0,0,0,0.2,0,0.4v27.2h26V8.8c0,0,0-0.4,0-0.4-1.8-0.8-5.8-2.4-12.8-2.4Z" fill="__FILL_COLOR__"/>   <path d="M34,38v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M14,38v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M20.4,32c0,0.8-0.6 1.6-1.6 1.6s-1.6-0.6-1.6-1.6 0.6-1.6 1.6-1.6 1.6 0.6 1.6 1.6Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="1"/>   <path d="M30.4,32c0,0.8-0.6 1.6-1.6 1.6s-1.6-0.6-1.6-1.6 0.6-1.6 1.6-1.6 1.6 0.6 1.6 1.6Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="1"/>   <path d="M20,44h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M39,10h-15c1.2,0,2,0.8,2,2v14c0,1.2-0.8,2-2,2h15c1.2,0,2-0.8,2-2v-14c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>     <path d="M22,26v-14c0-1.2 0.8-2,2-2h-15c-1.2,0-2,0.8-2,2v14c0,1.2 0.8,2,2,2h15c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M20,12h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M20,26h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9 8.83932C9 7.90724 9.43829 7.03279 10.2715 6.61502C12.2462 5.62486 16.6123 4 24 4C31.3877 4 35.7538 5.62486 37.7285 6.61502C38.5617 7.0328 39 7.90724 39 8.83932V36C39 37.1046 38.1046 38 37 38H11C9.89543 38 9 37.1046 9 36V8.83932Z"/><path d="M34 38V42"/><path d="M14 38V42"/><path d="M20.5 32C20.5 32.8284 19.8284 33.5 19 33.5C18.1716 33.5 17.5 32.8284 17.5 32C17.5 31.1716 18.1716 30.5 19 30.5C19.8284 30.5 20.5 31.1716 20.5 32Z"/><path d="M30.5 32C30.5 32.8284 29.8284 33.5 29 33.5C28.1716 33.5 27.5 32.8284 27.5 32C27.5 31.1716 28.1716 30.5 29 30.5C29.8284 30.5 30.5 31.1716 30.5 32Z"/><path d="M20 44L28 44"/><rect x="9" y="12" width="30" height="14"/><path d="M24 12V26"/><path d="M20 12L28 12"/><path d="M20 26L28 26"/>';
    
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

module.exports = Train;
