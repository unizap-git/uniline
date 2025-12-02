'use strict';

var React = require('react');

function BankCardOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M14,13v-4c0-1.2 0.8-2,2-2h26c1.2,0,2,0.8,2,2v18c0,1.2-0.8,2-2,2h-2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,23v12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,23v12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M34,30H4c-1.2,0-2-0.8-2-2v11c0,2.2 1.8,4,4,4h26c2.2,0,4-1.8,4-4v-11c0,1.2-0.8,2-2,2ZM19,36h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM27,36h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M32,17H6c-2.2,0-4,1.8-4,4v7c0-1.2 0.8-2,2-2h30c1.2,0,2,0.8,2,2v-7c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14 13V9C14 7.89543 14.8954 7 16 7H42C43.1046 7 44 7.89543 44 9V27C44 28.1046 43.1046 29 42 29H40"/><rect x="4" y="19" width="30" height="22" rx="2"/><path d="M4 28L34 28"/><path d="M34 23L34 35"/><path d="M4 23L4 35"/><path d="M11 34L19 34"/><path d="M25 34L27 34"/>';
    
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

module.exports = BankCardOne;
