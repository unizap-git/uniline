'use strict';

var React = require('react');

function GoldMedal(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,4h-13l-4,10.4c4.4 1,8.2,3.8,10.2,7.6l6.8-18Z" fill="__FILL_COLOR__"/>   <path d="M17,4H4l6.8,18c2-4,5.8-6.8,10.2-7.6l-4-10.4Z" fill="__FILL_COLOR__"/>   <path d="M39,21c-2.4-4.6-6.6-7.8-11.6-8.8-2.2-0.4-4.6-0.4-6.8,0-5 1-9.2,4.2-11.6,8.8-1.2,2.4-2,5.2-2,8,0,9.4,7.6,17,17,17s17-7.6,17-17-0.6-5.6-2-8ZM28,37h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-8.2h-0.4c-1 0.4-2.2,0-2.6-1.2-0.4-1 0.2-2.2 1.2-2.6l3-1c0.6-0.2 1.2,0,1.8 0.2 0.6 0.4 0.8 1 0.8 1.6v11h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 4H31L27 14.3001C31.4614 15.2057 35.2038 18.0914 37.2699 22L44 4Z"/><path d="M17 4H4L10.7301 22C12.7962 18.0914 16.5386 15.2057 21 14.3001L17 4Z"/><path d="M39 29C39 37.2843 32.2843 44 24 44C15.7157 44 9 37.2843 9 29C9 26.4718 9.62546 24.0897 10.7301 22C12.7962 18.0914 16.5386 15.2057 21 14.3001C21.9693 14.1033 22.9726 14 24 14C25.0274 14 26.0307 14.1033 27 14.3001C31.4614 15.2057 35.2038 18.0914 37.2699 22C38.3745 24.0897 39 26.4718 39 29Z"/><path d="M24 35V22L21 23M24 35H28M24 35H20"/>';
    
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

module.exports = GoldMedal;
