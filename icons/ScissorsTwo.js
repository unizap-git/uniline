'use strict';

var React = require('react');

function ScissorsTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16.2,18.4c-2.6,3.2-7.4,3.6-10.6 1-3.2-2.6-3.6-7.4-1-10.6,2.6-3.2,7.4-3.6,10.6-1,2.4,2,3.2,5,2.4,8l2.2 1.4c0.8 0.4 1 1.4 0.6,2,0,0,0,0,0,0h0c-0.4 0.6-1.4 0.8-2,0.4,0,0,0,0-0.2,0,0,0-1.8-1-1.8-1ZM6.6,11.2c1.2-2.2,4-2.8,6.2-1.6,2,1.2,2.8,3.6 1.8,5.8,0,0,0,0.2-0.2 0.4-1.2,2.2-4,2.8-6.2 1.6-2.2-1.2-2.8-4-1.6-6.2ZM26.6,16.6c-3.4 1-6,3.8-6.8,7.2-0.2 0.8-0.4 1.6-0.4,2.4,0,1-0.6,2-1.4,2.4l-2,1.2c-2.8-3.2-7.4-3.4-10.6-0.8-3.2,2.8-3.4,7.4-0.8,10.6,2.8,3.2,7.4,3.4,10.6 0.8,2.2-2,3.2-5,2.2-8l27.4-15.8c0.8-0.4 1-1.4 0.6-2,0-0.4-0.6-0.6-1-0.6l-1.6-0.4c-2-0.6-4-0.4-5.8,0,0,0-10.6,3.2-10.6,3.2ZM8.2,30.6c-2.2 1.2-3,4-1.6,6.2s4,3,6.2 1.6c0,0,0,0,0,0,2.2-1.2,2.8-4,1.6-6.2-1.2-2.2-4-2.8-6.2-1.6ZM24,25.6c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6-1.6 0.6-1.6 1.6 0.6 1.6 1.6 1.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M32.8,25.2c0.4-0.2 1-0.2 1.6,0l10.8,6.2c0.8 0.4 1 1.4 0.6,2,0,0.4-0.6 0.6-1 0.6l-1.6 0.4c-2,0.6-4,0.4-5.8,0l-10.2-3.2c-0.8-0.2-1.2-1-1-1.8,0-0.4 0.4-0.6 0.6-0.8l6-3.4h0Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16.2,17.1l2.8,1.6M16.2,17.1c-1.5,2.7-4.9,3.6-7.6,2.1s-3.6-4.9-2.1-7.6c0,0,0,0,0,0,1.5-2.6,4.9-3.5,7.6-2,2.6,1.5,3.5,4.9,2,7.5ZM19,18.7c1.2.7,2,2,2,3.4,0,.6,0,1.3.3,1.9M19,18.7l3.8,2.2M16.2,30.9l2.8-1.6M16.2,30.9c1.5,2.6.7,6-2,7.6-2.6,1.5-6,.7-7.6-2,0,0,0,0,0,0-1.5-2.7-.6-6,2.1-7.6,2.6-1.5,6-.6,7.5,2ZM19,29.3c1.2-.7,2-2,2-3.4,0-.6,0-1.3.3-1.9M19,29.3l3.8-2.2M22.8,20.9c1-1.2,2.3-2.1,3.8-2.5l9.8-3c1.5-.5,3.1-.5,4.6,0l1.5.4-14.4,8.3M22.8,20.9c-.7.9-1.3,1.9-1.6,3.1M28.2,24l14.4,8.3-1.5.4c-1.5.4-3.1.4-4.6,0l-9.8-3c-1.5-.5-2.8-1.3-3.8-2.5M28.2,24l-5.3,3.1"/>';
    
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

module.exports = ScissorsTwo;
