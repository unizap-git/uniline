'use strict';

var React = require('react');

function MarginOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M42,16H6c-1.2,0-2-0.8-2-2v20c0-1.2 0.8-2,2-2h36c1.2,0,2,0.8,2,2V14c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,36H6c-1.2,0-2-0.8-2-2v5c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5v-5c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M39,4H9c-2.8,0-5,2.2-5,5v5c0-1.2 0.8-2,2-2h36c1.2,0,2,0.8,2,2v-5c0-2.8-2.2-5-5-5Z" fill="__FILL_COLOR__"/>   </g>   <path d="M6,19c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M6,39c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,39c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,19c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M6 34H42"/><path d="M6 14H42"/><path d="M6 11V17"/><path d="M6 31V37"/><path d="M42 31V37"/><path d="M42 11V17"/>';
    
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

module.exports = MarginOne;
