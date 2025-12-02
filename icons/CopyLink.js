'use strict';

var React = require('react');

function CopyLink(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,10v-3c0-1.6 1.4-3,3-3h26c1.6,0,3 1.4,3,3v26c0,1.6-1.4,3-3,3h-3" fill="none" stroke-miterlimit="2"/>   <path d="M35,8H7c-2.8,0-5,2.2-5,5v28c0,2.8,2.2,5,5,5h28c2.8,0,5-2.2,5-5V13c0-2.8-2.2-5-5-5ZM23.8,32.6s0,0,0,0c0,0,0,0,0,0l-5.2,4.6c-1 1-2.4 1.6-4,1.6s-3-0.6-4.2-1.8c-1-1-1.6-2.6-1.6-4.2,0-1.6 0.6-3 1.6-4.2,0,0,1-1 1.6-1.6 0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8-1.6 1.6-1.6 1.6c-0.4 0.4-0.4 0.8-0.4 1.4s0,1 0.6 1.4c0.8 0.8 1.8 0.8,2.4,0l5.2-4.6c0.4-0.4 0.4-0.8 0.4-1.2,0-0.4-0.2-1-0.6-1.2-0.8-0.8-0.8-2,0-2.8 0.8-0.8,2-0.8,2.8,0,1 1 1.8,2.6 1.8,4,0,1.6-0.6,3-1.6,4ZM30.6,24.4l-1.8,2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l2-2c0.4-0.4 0.6-0.8 0.6-1.2,0-0.4-0.2-1-0.6-1.2-0.8-0.8-1.8-0.8-2.6,0l-5,5.2s0,0,0,0c-0.4 0.4-0.6 0.8-0.4 1.4,0,0.4 0.2 0.8 0.6 1.2 0.8 0.8 0.8,2,0,2.8-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-1-1-1.6-2.4-1.8-3.8,0-1.4 0.4-2.8 1.2-3.8,0,0,0-0.2 0.2-0.4l5.2-5.6c2.2-2.2,6-2.2,8.2,0,1 1 1.8,2.6 1.8,4,0,1.6-0.6,3-1.6,4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12 9.92704V7C12 5.34315 13.3431 4 15 4H41C42.6569 4 44 5.34315 44 7V33C44 34.6569 42.6569 36 41 36H38.0174"/><rect x="4" y="10" width="34" height="34" rx="3"/><path d="M18.4394 23.1101L23.7319 17.6006C25.1835 16.1489 27.5691 16.1809 29.0602 17.672C30.5513 19.1631 30.5833 21.5487 29.1316 23.0003L27.2215 25.0231"/><path d="M13.4661 28.7472C12.9558 29.2575 11.9006 30.2765 11.9006 30.2765C10.4489 31.7281 10.4095 34.3155 11.9006 35.8066C13.3917 37.2977 15.7772 37.3296 17.2289 35.878L22.3931 31.1896"/><path d="M18.6626 28.3284C17.97 27.6358 17.5922 26.7502 17.5317 25.8548C17.4619 24.8226 17.8138 23.7774 18.5912 23.0001"/><path d="M22.3213 25.8613C23.8124 27.3524 23.8444 29.738 22.3927 31.1896"/>';
    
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

module.exports = CopyLink;
