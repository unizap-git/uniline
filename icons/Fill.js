'use strict';

var React = require('react');

function Fill(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM36,34c0,1.2-0.8,2-2,2H14c-1.2,0-2-0.8-2-2V14c0-1.2 0.8-2,2-2h20c1.2,0,2,0.8,2,2v20Z" fill="__FILL_COLOR__"/>   <path d="M23,36c-0.6,0-1,0-1.4-0.6-0.8-0.8-0.8-2,0-2.8l11-11c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-11,11c-0.4 0.4-1 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>   <path d="M14,27c-0.6,0-1,0-1.4-0.6-0.8-0.8-0.8-2,0-2.8l11-11c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-11,11c-0.4 0.4-1 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>   <path d="M14,36c-0.6,0-1,0-1.4-0.6-0.8-0.8-0.8-2,0-2.8l20-20c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-20,20c-0.4 0.4-1 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><rect x="14" y="14" width="20" height="20"/><path d="M34 23L23 34"/><path d="M25 14L14 25"/><path d="M34 14L14 34"/><path d="M14 22V34H26"/><path d="M22 14H34V26"/>';
    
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

module.exports = Fill;
