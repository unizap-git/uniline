'use strict';

var React = require('react');

function Skull(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M35.8,36.4c4.6-3.6,7.2-9.2,7.2-15.2,0-10.6-8.6-19.2-19-19.2S5,10.6,5,21.2s2.6,11.4,7.2,15.2l-2.8,6.8c-0.2 0.6,0,1.4,0,1.8 0.4 0.6 1 0.8 1.6 0.8h8.8c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2h8c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2h8.8c0.6,0,1.2-0.4 1.6-0.8 0.4-0.6 0.4-1.2,0-1.8l-2.8-6.8ZM17,25c-2.8,0-5-2.2-5-5s2.2-5,5-5,5,2.2,5,5-2.2,5-5,5ZM31,25c-2.8,0-5-2.2-5-5s2.2-5,5-5,5,2.2,5,5-2.2,5-5,5Z" fill="__FILL_COLOR__"/>   <path d="M32,46h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M24,46h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M11.2632 44L14.6271 35.6852C10.031 32.5934 7 27.2927 7 21.2727C7 11.7333 14.6112 4 24 4C33.3888 4 41 11.7333 41 21.2727C41 27.2927 37.969 32.5934 33.3729 35.6852L36.7368 44H11.2632Z"/><path d="M20 38V44"/><path d="M28 38V44"/><path d="M17 23C18.6569 23 20 21.6569 20 20C20 18.3431 18.6569 17 17 17C15.3431 17 14 18.3431 14 20C14 21.6569 15.3431 23 17 23Z"/><path d="M31 23C32.6569 23 34 21.6569 34 20C34 18.3431 32.6569 17 31 17C29.3431 17 28 18.3431 28 20C28 21.6569 29.3431 23 31 23Z"/><path d="M32 44H24"/><path d="M24 44H16"/>';
    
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

module.exports = Skull;
