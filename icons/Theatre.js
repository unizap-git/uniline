'use strict';

var React = require('react');

function Theatre(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15,13s0,0,0,0c-2.8 0.8-5.2,2.4-6.8,3.8-0.8 0.6-1.6 1.4-2,1.8-0.2 0.2-0.4 0.4-0.6 0.6,0,0,0,0,0,0h0s0,0,0,0h0s0,0,0,0c-0.4 0.6-0.6 1.2-0.4,2l3.8,12.4c0.6 1.8 1.8,3.2,3.2,4.4 1.4 1,3 1.8,4.6,2.4 1.6 0.6,3 1,4.2 1.2 0.6,0,1.2,0,1.6 0.2 0.2,0,0.4,0,0.6,0,0,0,0.4,0,0.8,0,0.4,0,0.6-0.2 0.8-0.4,0,0,0.4-0.2 0.6-0.4 0.4-0.2 0.8-0.6 1.2-1,0,0-0.4,0-0.4-0.2-1.2-0.6-2.6-1.6-4.2-2.6-1-0.8-2-1.6-3-2.6-0.6 0.8-1.8 1.2-2.6 0.6-1-0.6-1.2-1.8-0.8-2.8,0,0,0,0,0-0.2 0.2-0.4 0.4-0.8 0.8-1.2-0.6-1.4-1.2-3-1.2-4.8v-13h0ZM11.4,22c-1 0.4-1.6 1.4-1.4,2.4 0.4 1 1.4 1.6,2.4 1.4h0c1-0.4 1.6-1.4 1.4-2.6-0.4-1-1.4-1.6-2.4-1.4h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M30,8c-2.8,0-5.6 0.8-7.6 1.6-1 0.4-1.8 0.8-2.4 1.2-0.2,0-0.6 0.2-0.6 0.4,0,0,0,0,0,0h0s0,0,0,0h0s0,0,0,0c-0.6 0.4-1 1-1 1.8v13c0,2,0.8,3.6 1.8,5 1 1.4,2.4,2.6,3.6,3.6 1.2 1,2.6 1.8,3.6,2.4 0.6 0.2 1 0.6 1.4 0.6 0.2,0,0.4,0,0.6 0.2,0,0,0.4,0,0.8,0s0.6,0,0.8,0c0.2,0,0.4,0,0.6-0.2 0.4,0,1-0.4 1.4-0.6 1-0.6,2.4-1.4,3.6-2.4 1.2-1,2.6-2.2,3.6-3.6 1-1.4 1.8-3.2 1.8-5v-13c0-0.8-0.4-1.4-1-1.8h0s0,0,0,0h0s0,0,0,0c0,0,0,0,0,0,0,0-0.4-0.2-0.6-0.4-0.6-0.4-1.4-0.8-2.4-1.2-2-0.8-4.8-1.6-7.6-1.6ZM40,13l1-1.8s0,0-1 1.8ZM26,14c-1.2,0-2,0.8-2,2s0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2h0ZM34,14c-1.2,0-2,0.8-2,2s0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2h0ZM24.6,22.6c-0.8 0.8-0.8,2,0,2.8,0,0,0,0,0,0,1 1,2.4,2.6,5.2,2.6s4.2-1.6,5.2-2.6c0,0,0,0,0,0,0.8-0.8 0.8-2,0-2.8s-2-0.8-2.8,0c-1 1-1.6 1.6-2.6 1.6s-1.6-0.4-2.6-1.6-2-0.8-2.8,0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13.9,23.8h0M26.2,39.4c-1.1,1.1-2,1.9-2.3,2-1.1.3-11.9-2.8-13.7-7.3-1.8-4.5-4-12.8-4.2-13.7-.1-.9,3.4-3.8,7.9-5.7M18.3,32.4c-.5.6-.9,1.2-1.2,1.9M27,24.1c1.1,1.1,2.2,2.3,4.4,2.3s3.3-1.2,4.4-2.3M27,15.3h0M35.8,15.3h0M20.4,9.8c0-.6,5.5-3.3,11-3.3s11,2.5,11,3.3v14.3c0,4.3-9.4,11-11,11s-11-6.7-11-11v-14.3Z"/>';
    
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

module.exports = Theatre;
