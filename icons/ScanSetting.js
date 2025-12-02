'use strict';

var React = require('react');

function ScanSetting(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40,3H8c-2.8,0-5,2.2-5,5v32c0,2.8,2.2,5,5,5h32c2.8,0,5-2.2,5-5V8c0-2.8-2.2-5-5-5ZM15.4,25.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-3-3c-0.8-0.8-0.8-2,0-2.8l3-3c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-1.6 1.6 1.6 1.6ZM28.4,35.4l-3,3c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-3-3c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l1.6 1.6 1.6-1.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8ZM28.4,15.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-1.6-1.6-1.6 1.6c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8l3-3c0.8-0.8,2-0.8,2.8,0l3,3c0.8 0.8 0.8,2,0,2.8ZM38.4,25.4l-3,3c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l1.6-1.6-1.6-1.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l3,3c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="5" width="38" height="38" rx="3"/><path d="M34 21L37 24L34 27"/><path d="M14 21L11 24L14 27"/><path d="M27 14L24 11L21 14"/><path d="M27 34L24 37L21 34"/>';
    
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

module.exports = ScanSetting;
