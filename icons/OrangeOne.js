'use strict';

var React = require('react');

function OrangeOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M17.4,41.2v-21.2s0,0,0,0c0,0,0,0,0,0,0,0,0,0,0-0.2,0,0,0-0.2,0-0.4,0,0,0,0,0,0,0,0,0-0.4 0.4-0.4,0,0,0,0,0,0,0,0,0,0,0,0l-14.8,14.8c-0.8 0.8-0.8,2,0,2.8,4.2,4.2,9.8,6.4,15.4,6.6-0.6-0.4-1-1-1-1.8Z" fill="__FILL_COLOR__"/>     <polygon points="17.8 18.6 18 18.6 18 18.6 17.8 18.6" fill="__FILL_COLOR__"/>     <path d="M35.6,3.8c-0.8-0.8-2-0.8-2.8,0l-14.8,14.8c0,0,0.4-0.2 0.4-0.4,0,0,0,0,0,0,0,0,0.4,0,0.4,0,0,0,0,0,0.2,0s0,0,0,0c0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0l20.6 0.8c1.2,0,2,1,2,2,0,1-1,2-2,2s0,0,0,0l-15.4-0.6,11.2,11.2c0.8 0.8 0.8,2,0,2.8,9-9,9-23.6,0-32.6Z" fill="__FILL_COLOR__"/>     <path d="M32.8,36.2l-11.4-11.4v16.4c0,0.8-0.4 1.4-1 1.8,5.6-0.2,11-2.4,15.4-6.6-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M19.4,43c-1.8,0-3.6-0.2-5.4-0.6-1-0.2-1.8-1.4-1.4-2.4 0.2-1 1.4-1.8,2.4-1.4,6.6 1.6,13.2-0.4,18-5,4.8-4.8,6.6-11.4,5-18-0.2-1 0.4-2.2 1.4-2.4 1-0.2,2.2 0.4,2.4 1.4,2,7.8-0.4,16-6,21.6s-10.2,6.8-16.2,6.8Z" fill="__FILL_COLOR__"/>   <path d="M14.4,27c-0.6,0-1,0-1.4-0.6-0.8-0.8-0.8-2,0-2.8l8.4-8.4c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-8.4,8.4c-0.4 0.4-1 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<g clip-path="url(#icon-2a5386826d6533ff)"><path d="M34.1508 34.8492C42.3518 26.6482 42.3518 13.3518 34.1508 5.15076L4.45227 34.8492C12.6533 43.0503 25.9497 43.0503 34.1508 34.8492Z"/><path d="M19.3011 19.9999L34.1504 34.8491"/><path d="M19.3018 19.9997V41.2129"/><path d="M19.3015 19.9999L39.8076 20.707"/><path d="M39.7545 14.9967C41.4194 21.8766 39.5661 29.4339 34.1947 34.8053C28.8232 40.1768 21.2659 42.0301 14.3861 40.3652"/><path d="M14.3516 24.9496L22.8369 16.4644"/></g><defs><clipPath id="icon-2a5386826d6533ff"><rect width="48" height="48"/></clipPath></defs>';
    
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

module.exports = OrangeOne;
