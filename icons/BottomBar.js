'use strict';

var React = require('react');

function BottomBar(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M42,34H6c-1.2,0-2-0.8-2-2v7c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5v-7c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M39,4H9c-2.8,0-5,2.2-5,5v23c0-1.2 0.8-2,2-2h36c1.2,0,2,0.8,2,2V9c0-2.8-2.2-5-5-5Z" fill="__FILL_COLOR__"/>   </g>   <path d="M6,37c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,37c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M6 32H42"/><path d="M6 29V35"/><path d="M42 29V35"/>';
    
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

module.exports = BottomBar;
