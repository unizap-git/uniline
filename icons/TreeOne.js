'use strict';

var React = require('react');

function TreeOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,38c-2.4,0-4.6-0.6-6.8-1.6l1.6-3.6c3.2 1.6,7 1.6,10.4,0l1.6,3.6c-2.2 1-4.4 1.6-6.8 1.6Z" fill="__FILL_COLOR__"/>   <path d="M24,46c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M24,2C14.6,2,7,10,7,20s7.6,18,17,18c-1.2,0-2-0.8-2-2v-6.2l-5.4-5.4c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.6,2.6v-10.2c0-1.2 0.8-2,2-2s2,0.8,2,2v3.2l2.6-2.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-5.4,5.4v13.2c0,1.2-0.8,2-2,2,9.4,0,17-8,17-18S33.4,2,24,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<ellipse cx="24" cy="20" rx="15" ry="16"/><path d="M24 14L24 36"/><path d="M30 34.6689C28.1626 35.5253 26.1333 36.0003 24 36.0003C21.8667 36.0003 19.8374 35.5253 18 34.6689"/><path d="M24 36L24 44"/><path d="M24 22L30 16"/><path d="M24 29L18 23"/>';
    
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

module.exports = TreeOne;
