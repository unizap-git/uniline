'use strict';

var React = require('react');

function BugTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36,34h0c0-0.6,0-1.4,0-2v-2h2c1.2,0,2-0.8,2-2s-0.8-2-2-2h-2.2c0-0.6-0.2-1.4-0.6-2h-1.2c2.2,0,4-1.8,4-4v-4c0-1.2-0.8-2-2-2s-2,0.8-2,2v4h-1c-0.2-0.4-0.6-0.6-1-1v-3c0-2-0.8-3.8-2-5.2l1.4-1.4c0.4-0.4 0.6-0.8 0.6-1.4v-2c0-1.2-0.8-2-2-2s-2,0.8-2,2v1.2l-1.4 1.4c-1.8-0.6-3.6-0.6-5.4,0l-1.4-1.4v-1.2c0-1.2-0.8-2-2-2s-2,0.8-2,2v2c0,0.6 0.2 1 0.6 1.4l1.4 1.4c-1.2 1.4-2,3.2-2,5.2v3c-0.4 0.2-0.6 0.6-1 1h-1v-4c0-1.2-0.8-2-2-2s-2,0.8-2,2v4c0,2.2 1.8,4,4,4h-1.4c-0.2 0.6-0.4 1.4-0.6,2h-2.2c-1.2,0-2,0.8-2,2s0.8,2,2,2h2v2c0,0.6,0,1.4,0,2h0c-2.2,0-4,1.8-4,4v4c0,1.2 0.8,2,2,2s2-0.8,2-2v-4h1.6c1.8,3,4.8,5.2,8.4,5.8v-19.8c0-1.2 0.8-2,2-2s2,0.8,2,2v19.8c3.6-0.6,6.6-2.8,8.4-5.8h1.6v4c0,1.2 0.8,2,2,2s2-0.8,2-2v-4c0-2.2-1.8-4-4-4ZM28,16.8c-0.6-0.2-1.2-0.4-1.8-0.6h-0.2c-1.2-0.2-2.6-0.2-3.8,0h-0.2c-0.6,0-1.2 0.4-1.8 0.6v-0.8c0-2.2 1.8-4,4-4s4,1.8,4,4v0.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M20,9.9l-2-2v-2M28,9.9l2-2v-2M24,18v24.1M24,18c5.5,0,10,4.5,10,10M24,18c-5.5,0-10,4.5-10,10M24,18c2.2,0,4.2.7,6,2h0v-4c0-3.3-2.7-6-6-6s-6,2.7-6,6v4h0c1.7-1.3,3.8-2,6-2ZM13.9,28h-4M13.9,28v4c0,5.5,4.5,10,10,10s10-4.5,10-10v-4M38.1,28h-4.1M14,36h-2.1c-1.1,0-2,.9-2,2v4M34,36h2.1c1.1,0,2,.9,2,2v4M32,22h2c1.1,0,2-.9,2-2v-4M16,22h-2.1c-1.1,0-2-.9-2-2v-4"/>';
    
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

module.exports = BugTwo;
