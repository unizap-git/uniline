'use strict';

var React = require('react');

function CompassOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M19,4h10" fill="none"/>   <g>     <path d="M41,29h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2,0-10.4-8.6-19-19-19 1.2,0,2,0.8,2,2v4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2-10.4,0-19,8.6-19,19,0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2,0,10.4,8.6,19,19,19-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2,10.4,0,19-8.6,19-19,0,1.2-0.8,2-2,2ZM29.8,28l-4,7c-0.4 0.6-1 1-1.8 1s-1.4-0.4-1.8-1l-4-7c-0.4-0.6-0.4-1.4,0-2l4-7c0.8-1.2,2.8-1.2,3.4,0l4,7c0.4 0.6 0.4 1.4,0,2Z" fill="__FILL_COLOR__"/>     <polygon points="22.4 27 24 30 25.6 27 24 24 22.4 27" fill="__FILL_COLOR__"/>   </g>   <path d="M24,46c-2.6,0-5-0.4-7.2-1.4-1-0.4-1.6-1.6-1-2.6 0.4-1 1.6-1.6,2.6-1,3.6 1.6,7.8 1.6,11.4,0,1-0.4,2.2,0,2.6 1 0.4 1,0,2.2-1,2.6-2.4 1-4.8 1.4-7.2 1.4Z" fill="__FILL_COLOR__"/>   <path d="M8.2,35.6c-0.8,0-1.6-0.4-1.8-1.2-1-2.4-1.4-4.8-1.4-7.2s0.4-5 1.4-7.2c0.4-1 1.6-1.6,2.6-1 1 0.4 1.6 1.6 1,2.6-0.8 1.8-1.2,3.8-1.2,5.8s0.4,4,1.2,5.8c0.4 1,0,2.2-1,2.6-0.2,0-0.6,0-0.8,0Z" fill="__FILL_COLOR__"/>   <path d="M39.8,35.6c-0.2,0-0.6,0-0.8,0-1-0.4-1.6-1.6-1-2.6 0.8-1.8 1.2-3.8 1.2-5.8s-0.4-4-1.2-5.8c-0.4-1,0-2.2 1-2.6 1-0.4,2.2,0,2.6 1 1,2.4 1.4,4.8 1.4,7.2s-0.4,5-1.4,7.2c-0.4 0.8-1 1.2-1.8 1.2Z" fill="__FILL_COLOR__"/>   <path d="M17,11.6c2.2-1,4.4-1.6,7-1.6s4.8 0.6,7 1.6" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C33.3888 44 41 36.3888 41 27C41 17.6112 33.3888 10 24 10C14.6112 10 7 17.6112 7 27C7 36.3888 14.6112 44 24 44Z"/><path d="M19 4H29"/><path d="M20 27L24 20L28 27L24 34L20 27Z"/><path d="M7 27H11"/><path d="M37 27H41"/><path d="M24 10L24 14"/><path d="M24 40L24 44"/><path d="M17.5 42.7131C19.5024 43.5424 21.6978 44 24 44C26.3022 44 28.4976 43.5424 30.5 42.7131"/><path d="M8.28691 20.5C7.45764 22.5024 7 24.6978 7 27C7 29.3022 7.45764 31.4976 8.28691 33.5"/><path d="M39.7129 20.5C40.5422 22.5024 40.9998 24.6978 40.9998 27C40.9998 29.3022 40.5422 31.4976 39.7129 33.5"/><path d="M17.0078 11.5C19.1405 10.5364 21.5077 10 24.0001 10C26.4925 10 28.8597 10.5364 30.9924 11.5"/>';
    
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

module.exports = CompassOne;
