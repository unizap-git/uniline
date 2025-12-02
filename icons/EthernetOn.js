'use strict';

var React = require('react');

function EthernetOn(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M19,15v4c0,1.2 0.8,2,2,2s2-0.8,2-2v-4c0-1.2-0.8-2-2-2s-2,0.8-2,2Z" fill="__FILL_COLOR__"/>   <path d="M25,15v4c0,1.2 0.8,2,2,2s2-0.8,2-2v-4c0-1.2-0.8-2-2-2s-2,0.8-2,2Z" fill="__FILL_COLOR__"/>   <path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM36,27c0,1.2-0.8,2-2,2h-3v4c0,1.2-0.8,2-2,2h-10c-1.2,0-2-0.8-2-2v-4h-3c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2h20c1.2,0,2,0.8,2,2v12Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><rect x="19" y="27" width="10" height="6"/><rect x="14" y="15" width="20" height="12"/><path d="M21 19V15"/><path d="M27 19V15"/>';
    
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

module.exports = EthernetOn;
