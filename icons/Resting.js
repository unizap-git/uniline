'use strict';

var React = require('react');

function Resting(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,26v12" fill="none"/>   <path d="M24,28c-1.2,0-2-0.8-2-2V6c0-1.2 0.8-2,2-2s2,0.8,2,2v20c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M24,4v2" fill="none"/>   <path d="M8,40h26l6-6" fill="none"/>   <path d="M15,40v4" fill="none"/>   <path d="M32,40v4" fill="none"/>   <g>     <path d="M16.4,27.4c0,0,0-0.2 0.2-0.4,0,0,0,0.2-0.2 0.4Z" fill="__FILL_COLOR__"/>     <path d="M16.8,26.6c0,0,0,0.2,0,0.4,0,0,0-0.2,0-0.4Z" fill="__FILL_COLOR__"/>     <path d="M16,27.6c0,0-0.2,0-0.4 0.2,0,0,0.2,0,0.4-0.2Z" fill="__FILL_COLOR__"/>     <path d="M14.2,27.8s0,0-0.2,0c0,0,0,0,0.2,0Z" fill="__FILL_COLOR__"/>     <path d="M13.6,27.2s0,0,0,0c0,0,0,0,0,0Z" fill="__FILL_COLOR__"/>     <path d="M13.2,27s0,0,0-0.2c0,0,0,0,0,0.2Z" fill="__FILL_COLOR__"/>     <path d="M31,25.8s0.4-4.2-1.8-10c-0.8-2.4-2-4-3.2-5.2v14.6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-14.8c-1.4 1.4-3.2,3.4-4.2,5.6-2.2,4.8-1,9.6-0.8,9.6,0,0.2,0,0.4,0,0.6,0,0,0,0,0,0,0-1.4 1.2-3,2.4-3s2.4 1.6,2.4,3 0.8,2,2,2,2-0.8,2-2,1.2-3,2.4-3,2.4 1.6,2.4,3,0,0,0,0.2c0,0,0-0.4,0-0.4Z" fill="__FILL_COLOR__"/>     <path d="M15,28s0,0,0,0c0,0,0,0,0,0s0,0,0,0c0,0,0,0,0,0Z" fill="__FILL_COLOR__"/>     <polygon points="33 28 33 28 33 28 33 28" fill="__FILL_COLOR__"/>     <path d="M4,24v2c0,1.2 0.8,2,2,2s2-0.8,2-2,1.2-3,2.4-3 1.8 0.8,2.2 1.8c-0.4-2.2-0.4-6.4 1.4-10.6,2.8-6,8.4-9.8,8.8-9.8,0,0,0,0,0,0,0,0,0,0,0.2,0,0,0,0,0,0.2,0,0,0,0,0,0.2,0,0,0,0,0,0,0C13,4,4,13,4,24Z" fill="__FILL_COLOR__"/>     <path d="M34.8,26.6c0,0,0,0.2,0,0.4,0,0,0-0.2,0-0.4Z" fill="__FILL_COLOR__"/>     <path d="M24,4s0,0,0,0c0,0,0,0,0.2,0,0,0,0,0,0.2,0,0,0,0,0,0.2,0,0,0,0,0,0,0,0.2,0,5.2,3,7.8,10,2.2,6,2.2,10.4,2.2,11.6,0-1.4 1.2-2.8,2.4-2.8s2.4 1.6,2.4,3 0.8,2,2,2,2-0.8,2-2v-2c0-11-9-20-20-20Z" fill="__FILL_COLOR__"/>     <path d="M34.4,27.4s0,0,0-0.2c0,0,0,0,0,0.2Z" fill="__FILL_COLOR__"/>     <path d="M34,27.8s0,0-0.2,0c0,0,0,0,0.2,0Z" fill="__FILL_COLOR__"/>     <path d="M31.6,27.4s0,0,0.2 0.2c0,0-0.2,0-0.2-0.2Z" fill="__FILL_COLOR__"/>     <path d="M31.4,27c0,0,0-0.2,0-0.4,0,0,0,0.2,0,0.4Z" fill="__FILL_COLOR__"/>     <path d="M32.6,27.8c0,0-0.2,0-0.4,0,0,0,0.2,0,0.4,0Z" fill="__FILL_COLOR__"/>   </g>   <path d="M28.4,21c2.4,0,4.4,2.6,4.4,5,0-2.4,2-5,4.4-5" fill="none"/>   <path d="M28.4,21c-2.4,0-4.4,2.6-4.4,5,0-2.4-2-5-4.4-5" fill="none"/>   <path d="M10.4,21c2.4,0,4.4,2.6,4.4,5,0-2.4,2-5,4.4-5" fill="none"/>   <path d="M15.8,8c2.4-1.2,5.2-2,8.2-2s5.8 0.8,8.2,2" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 26V38"/><path d="M24 6V26"/><path d="M24 4V6"/><path d="M8 40H34L40 34"/><path d="M15 40V44"/><path d="M32 40V44"/><path d="M24 6C14.0589 6 6 14.034 6 23.9444V26C6 23.5224 8.01472 21 10.5 21C12.9853 21 15 23.5224 15 26C15 23.5224 17.0147 21 19.5 21C21.9853 21 24 23.5224 24 26C24 23.5224 26.0147 21 28.5 21C30.9853 21 33 23.5224 33 26C33 23.5224 35.0147 21 37.5 21C39.9853 21 42 23.5224 42 26V23.9444C42 14.034 33.9411 6 24 6Z"/><path d="M15.0003 26C15.0003 26 13.4999 20.5 16.0005 15C18.5011 9.49998 24.0002 5.99999 24.0002 5.99999"/><path d="M33.0002 26C33.0002 26 33.5006 21.5 31.0003 15C28.5 8.5 24.0002 5.99999 24.0002 5.99999"/><path d="M24 25V6"/><path d="M28.5 21C30.9853 21 33 23.5224 33 26C33 23.5224 35.0147 21 37.5 21"/><path d="M28.5 21C26.0147 21 24 23.5224 24 26C24 23.5224 21.9853 21 19.5 21"/><path d="M10.5 21C12.9853 21 15 23.5224 15 26C15 23.5224 17.0147 21 19.5 21"/><path d="M15.7334 8C18.2088 6.72196 21.0197 6 23.9998 6C26.9798 6 29.7908 6.72196 32.2661 8"/>';
    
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

module.exports = Resting;
