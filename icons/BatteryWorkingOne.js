'use strict';

var React = require('react');

function BatteryWorkingOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,20h2c1.2,0,2,0.8,2,2v4c0,1.2-0.8,2-2,2h-2v-8Z" fill="__FILL_COLOR__"/>   <path d="M38,12H6c-2.2,0-4,1.8-4,4v16c0,2.2 1.8,4,4,4h32c2.2,0,4-1.8,4-4v-16c0-2.2-1.8-4-4-4ZM15,27c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6ZM21,27c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6ZM27,27c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6ZM33,27c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="14" width="36" height="20" rx="2"/><path d="M42 20H44C45.1046 20 46 20.8954 46 22V26C46 27.1046 45.1046 28 44 28H42V20Z"/><path d="M13 21V27"/><path d="M19 21V27"/><path d="M25 21V27"/><path d="M31 24V27"/>';
    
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

module.exports = BatteryWorkingOne;
