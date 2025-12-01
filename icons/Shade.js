'use strict';

var React = require('react');

function Shade(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,12.5v7.2c0,1.2-1,2.2-2.2,2.2h0c-1.2,0-2.2-1-2.2-2.2v-.7" fill="none"/>   <g>     <path d="M8.4,13.3c0,0,0,.1,0,.2,0,0,0-.1,0-.2Z" fill="__FILL_COLOR__"/>     <path d="M8.2,13.7c0,0,0-.1.1-.2,0,0,0,.1-.1.2Z" fill="__FILL_COLOR__"/>     <path d="M8,13.8c0,0-.1,0-.2.1,0,0,.1,0,.2-.1Z" fill="__FILL_COLOR__"/>     <path d="M7.1,13.9s0,0-.1,0c0,0,0,0,.1,0Z" fill="__FILL_COLOR__"/>     <path d="M15.5,12.9s.2-2.1-.9-5c-.4-1.2-1-2-1.6-2.6v7.3c0,.6-.4,1-1,1s-1-.4-1-1v-7.4c-.7.7-1.6,1.7-2.1,2.8-1.1,2.4-.5,4.8-.4,4.8,0,.1,0,.2,0,.3,0,0,0,0,0,0,0-.7.6-1.5,1.2-1.5s1.2.8,1.2,1.5.4,1,1,1,1-.4,1-1,.6-1.5,1.2-1.5,1.2.8,1.2,1.5,0,0,0,.1c0,0,0-.2,0-.2Z" fill="__FILL_COLOR__"/>     <path d="M6.8,13.6s0,0,0,0c0,0,0,0,0,0Z" fill="__FILL_COLOR__"/>     <path d="M7.5,14s0,0,0,0c0,0,0,0,0,0s0,0,0,0c0,0,0,0,0,0Z" fill="__FILL_COLOR__"/>     <path d="M6.6,13.5s0,0,0-.1c0,0,0,0,0,.1Z" fill="__FILL_COLOR__"/>     <path d="M2,12v1c0,.6.4,1,1,1s1-.4,1-1,.6-1.5,1.2-1.5.9.4,1.1.9c-.2-1.1-.2-3.2.7-5.3,1.4-3,4.2-4.9,4.4-4.9,0,0,0,0,0,0,0,0,0,0,.1,0,0,0,0,0,.1,0,0,0,0,0,.1,0,0,0,0,0,0,0C6.5,2,2,6.5,2,12Z" fill="__FILL_COLOR__"/>     <path d="M17.4,13.3c0,0,0,.1,0,.2,0,0,0-.1,0-.2Z" fill="__FILL_COLOR__"/>     <path d="M17.2,13.7s0,0,0-.1c0,0,0,0,0,.1Z" fill="__FILL_COLOR__"/>     <path d="M12,2s0,0,0,0c0,0,0,0,.1,0,0,0,0,0,.1,0,0,0,0,0,.1,0,0,0,0,0,0,0,.1,0,2.6,1.5,3.9,5,1.1,3,1.1,5.2,1.1,5.8,0-.7.6-1.4,1.2-1.4s1.2.8,1.2,1.5.4,1,1,1,1-.4,1-1v-1c0-5.5-4.5-10-10-10Z" fill="__FILL_COLOR__"/>     <path d="M17,13.9s0,0-.1,0c0,0,0,0,.1,0Z" fill="__FILL_COLOR__"/>     <path d="M15.8,13.7s0,0,.1.1c0,0-.1,0-.1-.1Z" fill="__FILL_COLOR__"/>     <path d="M15.7,13.5c0,0,0-.1,0-.2,0,0,0,.1,0,.2Z" fill="__FILL_COLOR__"/>     <path d="M16.3,13.9c0,0-.1,0-.2,0,0,0,.1,0,.2,0Z" fill="__FILL_COLOR__"/>     <polygon points="16.5 14 16.5 14 16.5 14 16.5 14" fill="__FILL_COLOR__"/>   </g>   <path d="M12,3v-1" fill="none"/>   <path d="M14.2,10.5c1.2,0,2.2,1.3,2.2,2.5,0-1.2,1-2.5,2.2-2.5" fill="none"/>   <path d="M14.2,10.5c-1.2,0-2.2,1.3-2.2,2.5,0-1.2-1-2.5-2.2-2.5" fill="none"/>   <path d="M5.2,10.5c1.2,0,2.2,1.3,2.2,2.5,0-1.2,1-2.5,2.2-2.5" fill="none"/>   <path d="M7.9,5c-.4,0-.7-.2-.9-.5-.3-.5,0-1.1.4-1.3,2.8-1.5,6.4-1.5,9.2,0,.5.3.7.9.4,1.3-.3.5-.9.7-1.3.4-2.3-1.2-5.1-1.2-7.3,0-.1,0-.3.1-.5.1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24 6C14.0589 6 6 14.034 6 23.9444V26C6 23.5224 8.01472 21 10.5 21C12.9853 21 15 23.5224 15 26C15 23.5224 17.0147 21 19.5 21C21.9853 21 24 23.5224 24 26C24 23.5224 26.0147 21 28.5 21C30.9853 21 33 23.5224 33 26C33 23.5224 35.0147 21 37.5 21C39.9853 21 42 23.5224 42 26V23.9444C42 14.034 33.9411 6 24 6Z"/><path d="M15.0003 26C15.0003 26 13.4999 20.5 16.0005 15C18.5011 9.49998 24.0002 5.99999 24.0002 5.99999"/><path d="M33.0002 26C33.0002 26 33.5006 21.5 31.0003 15C28.5 8.5 24.0002 5.99999 24.0002 5.99999"/><path d="M24 25V39.5C24 41.9853 21.9853 44 19.5 44V44C17.0147 44 15 41.9853 15 39.5V38.1818"/><path d="M24 25V6"/><path d="M24 6V4"/><path d="M28.5 21C30.9853 21 33 23.5224 33 26C33 23.5224 35.0147 21 37.5 21"/><path d="M28.5 21C26.0147 21 24 23.5224 24 26C24 23.5224 21.9853 21 19.5 21"/><path d="M10.5 21C12.9853 21 15 23.5224 15 26C15 23.5224 17.0147 21 19.5 21"/><path d="M15.7334 8C18.2088 6.72196 21.0197 6 23.9998 6C26.9798 6 29.7908 6.72196 32.2661 8"/>';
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

module.exports = Shade;
