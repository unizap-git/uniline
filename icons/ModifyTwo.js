'use strict';

var React = require('react');

function ModifyTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M20,11h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M20,41h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M14,39V9c0-1.2 0.8-2,2-2H6c-2.2,0-4,1.8-4,4v26c0,2.2 1.8,4,4,4h10c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M42,7h-26c1.2,0,2,0.8,2,2v30c0,1.2-0.8,2-2,2h26c2.2,0,4-1.8,4-4V11c0-2.2-1.8-4-4-4ZM21.6,15.6c0.8-0.8,2-0.8,2.8,0l2,2c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-2-2c-0.8-0.8-0.8-2,0-2.8ZM38.4,32.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-2-2c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2,2c0.8 0.8 0.8,2,0,2.8ZM38.4,18.4l-14,14c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l14-14c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="9" width="40" height="30" rx="2"/><path d="M16 9V39"/><path d="M20 9H12"/><path d="M20 39H12"/><path d="M23 31L37 17"/><path d="M25 19L23 17"/><path d="M37 31L35 29"/>';
    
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

module.exports = ModifyTwo;
