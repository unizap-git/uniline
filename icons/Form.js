'use strict';

var React = require('react');

function Form(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,38v-21,21Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M4,40c-1.2,0-2-0.8-2-2v-21c0-1.2 0.8-2,2-2s2,0.8,2,2v21c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,38v-21,21Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M44,40c-1.2,0-2-0.8-2-2v-21c0-1.2 0.8-2,2-2s2,0.8,2,2v21c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M29,40v-9h-10v9c0,1.2-0.8,2-2,2h14c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M15,40v-9H4c-1.2,0-2-0.8-2-2v9c0,2.2 1.8,4,4,4h11c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M44,31h-11v9c0,1.2-0.8,2-2,2h11c2.2,0,4-1.8,4-4v-9c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M4,27h11v-6H4c-1.2,0-2-0.8-2-2v10c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M44,21h-11v6h11c1.2,0,2,0.8,2,2v-10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,6H6c-2.2,0-4,1.8-4,4v9c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2v-9c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <rect x="19" y="21" width="10" height="6" fill="__FILL_COLOR__"/>   </g>   <path d="M39,42H9c-1.2,0-2-0.8-2-2s0.8-2,2-2h30c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="32" rx="2"/><path fill-rule="evenodd" clip-rule="evenodd" d="M4 29H44H4Z"/><path d="M4 29H44"/><path fill-rule="evenodd" clip-rule="evenodd" d="M4 19H44H4Z"/><path d="M4 19H44"/><path fill-rule="evenodd" clip-rule="evenodd" d="M17 40V19V40Z"/><path d="M17 40V19"/><path fill-rule="evenodd" clip-rule="evenodd" d="M4 38V17V38Z"/><path d="M4 38V17"/><path fill-rule="evenodd" clip-rule="evenodd" d="M44 38V17V38Z"/><path d="M44 38V17"/><path fill-rule="evenodd" clip-rule="evenodd" d="M31 40V19V40Z"/><path d="M31 40V19"/><path d="M9 40H39"/>';
    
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

module.exports = Form;
