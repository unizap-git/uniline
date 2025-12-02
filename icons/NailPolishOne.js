'use strict';

var React = require('react');

function NailPolishOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="15" y="2" width="18" height="20" rx="2" ry="2" fill="__FILL_COLOR__"/>   <g>     <polygon points="24.4 34 23.6 34 23.4 35 24.6 35 24.4 34" fill="__FILL_COLOR__"/>     <path d="M38,18h-14c1.2,0,2,0.8,2,1.8v10.2c1,0,1.8 0.6,2,1.6l1,5c0,0.6,0,1.2-0.4 1.6-0.4 0.4-1 0.8-1.6 0.8h-6c-0.6,0-1.2-0.2-1.6-0.8s-0.6-1-0.4-1.6l1-5c0-1 1-1.6,2-1.6v-10.2c0-1 0.8-1.8,2-1.8h-14c-2.2,0-4,1.8-4,4v20c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4v-20c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M31,22h-14c-1.2,0-2-0.8-2-2s0.8-2,2-2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="8" y="20" width="32" height="24" rx="2"/><rect x="17" y="4" width="14" height="16"/><path d="M22 32H26L27 37H21L22 32Z"/><path d="M24 20V32"/><path d="M31 20H17"/>';
    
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

module.exports = NailPolishOne;
