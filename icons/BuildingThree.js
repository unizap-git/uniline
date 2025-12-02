'use strict';

var React = require('react');

function BuildingThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M18,44v-17.4l-4,2.4v14.8c0,1.2-0.8,2-2,2h8c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M34,44v-14.8l-4-2.4v17.4c0,1.2-0.8,2-2,2h8c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M45,19.4L25,6.4c-0.6-0.4-1.6-0.4-2.2,0L3,19.4c-0.6 0.4-1 1-1 1.6v23c0,1.2 0.8,2,2,2h8c-1.2,0-2-0.8-2-2v-16c0-0.6 0.4-1.4 1-1.6l8-5c0.6-0.4 1.4-0.4,2,0,0.6 0.4 1 1 1 1.8v21c0,1.2-0.8,2-2,2h8c-1.2,0-2-0.8-2-2v-21c0-0.8 0.4-1.4 1-1.8 0.6-0.4 1.4-0.4,2,0l8,5c0.6 0.4 1 1 1 1.6v16c0,1.2-0.8,2-2,2h8c1.2,0,2-0.8,2-2v-23c0-0.6-0.4-1.4-1-1.6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M41,46H8c-1.2,0-2-0.8-2-2s0.8-2,2-2h33c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M24 8L44 21V44H4L4 21L24 8Z"/><path d="M20 44V23L12 28L12 44"/><path d="M28 44V23L36 28L36 44"/><path d="M41 44H8"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: fill ? undefined : 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: fill ? undefined : 'round',
    strokeLinejoin: fill ? undefined : 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = BuildingThree;
