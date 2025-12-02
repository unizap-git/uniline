'use strict';

var React = require('react');

function TrousersBellBottoms(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38,40.6l-4-16.8v-11.8c0,0,0-0.4,0-0.4l-2-8c-0.2-0.8-1-1.6-2-1.6h-12c-1,0-1.8 0.6-2,1.6l-2,8c0,0,0,0.4,0,0.4v11.8l-4,16.8c-0.2 1 0.4,2.2 1.4,2.4l12,3c0,0,0.4,0,0.4,0-1.2,0-2-0.8-2-2v-28c0-1.2 0.8-2,2-2s2,0.8,2,2v28c0,1.2-0.8,2-2,2,0,0,0.4,0,0.4,0l12-3c1-0.2 1.8-1.4 1.4-2.4Z" fill="__FILL_COLOR__"/>   <path d="M24,46c0,0-0.4,0-0.4,0l-12-3c-1-0.2-1.8-1.4-1.4-2.4 0.2-1 1.4-1.8,2.4-1.4l11.6,2.8,11.6-2.8c1-0.2,2.2 0.4,2.4 1.4 0.2 1-0.4,2.2-1.4,2.4l-12,3c0,0-0.4,0-0.4,0Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16 12L18 4H30L32 12V24L36 41L24 44L12 41L16 24V12Z"/><path d="M24 44V16"/><path d="M12 41L24 44L36 41"/>';
    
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

module.exports = TrousersBellBottoms;
