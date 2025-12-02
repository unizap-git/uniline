'use strict';

var React = require('react');

function BellActive(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M22.4,7.6c-0.2-1-1.2-1.8-2.4-1.6s-1.8 1.2-1.6,2.4l0.6,3.4c-4.2,2.2-6.6,6.8-5.6,11.6l0.6,3v0.6c0.6,2.8-0.4,4.6-1.2,6-0.6 1-1,2-0.8,2.8 0.2 1.2 0.4,2.4 1.6,2.2l25.4-4.8c1-0.2 0.8-1.4 0.6-2.6-0.2-1.2-1.2-2.2-2.4-3.4-1.2-1.2-2.4-2.6-2.8-4.2-0.4-2.2-0.6-2.8-0.6-3.2,0,0,0-0.2,0-0.4-1-5.2-5.4-8.8-10.8-8.8,0,0-0.6-3.2-0.6-3.2Z" fill="__FILL_COLOR__"/>   <path d="M13,8.6c0.8 0.8 0.8,2,0,2.8-2.2,2.4-3.4,5.2-3.6,8.6,0,1.2-1,2-2.2 1.8-1.2,0-2-1-1.8-2.2 0.4-4.2 1.8-7.8,4.6-11 0.8-0.8,2-0.8,2.8,0,0,0,0,0,0,0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M17.8,39.4c1.4 1.6,3.4,2.6,5.6,2.6,3.2,0,5.8-2.2,6.6-5,0,0-12.2,2.4-12.2,2.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M21.8,10.7l-.9-4.7M21.8,10.7c5.8-.9,11.2,3,12.2,8.8l.7,3.6c.9,4.7,4.8,5.2,5.3,7.6.2,1.2.4,2.4-.6,2.6l-25.7,4.8c-1.1.2-1.3-1-1.5-2.2-.4-2.4,3-4.3,2.2-9-.4-2.4.4,2.4-.7-3.6-1.1-5.7,2.5-11.3,8.2-12.6h0ZM7.5,19.6c.3-3.8,1.7-7,4.2-9.8M17.1,37.4c1.3,3.7,5.3,5.6,9,4.3,2.6-.9,4.4-3.2,4.7-5.9l.2-1-13.8,2.6Z"/>';
    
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

module.exports = BellActive;
