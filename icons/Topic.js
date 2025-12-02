'use strict';

var React = require('react');

function Topic(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<polygon points="22 26 25 26 25.8 21.8 22.8 21.8 22 26" fill="__FILL_COLOR__"/>   <path d="M24,2C11.8,2,2,11.8,2,24s0.6,5.8 1.6,8.4c0.4 1.2 1,2.2 1.8,3.4,0,0.6-0.4,2-1.4,5.8,0,0.6,0,1.4 0.6,2s1.2 0.8,2,0.6c3.6-1,5.2-1.2,5.8-1.4 1 0.6,2.2 1.2,3.4 1.8,2.6 1.2,5.6 1.6,8.4 1.6,12.2,0,22-9.8,22-22S36.2,2,24,2ZM33.4,21.8h-3.6l-0.8,4.2h2.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-3l-0.4,2.6c0,1-1 1.6-2,1.6s-0.2,0-0.4,0c-1,0-1.8-1.2-1.6-2.4l0.4-2h-3l-0.4,2.6c0,1-1 1.6-2,1.6s-0.2,0-0.4,0c-1,0-1.8-1.2-1.6-2.4l0.4-2h-2.6c-1.2,0-2-0.8-2-2s0.8-2,2-2h3.4l0.8-4.2h-2.2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2.8l0.4-2.4c0-1 1.2-1.8,2.4-1.6 1,0,1.8 1.2 1.6,2.4l-0.4 1.8h3l0.4-2.4c0-1 1.2-1.8,2.4-1.6 1,0,1.8 1.2 1.6,2.4l-0.4 1.8h2.8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 26.7117 4.53967 29.2974 5.51747 31.6554C6.02232 32.8729 6.64396 34.0297 7.36843 35.1119C7.61157 35.4751 7.15543 37.7711 6 42C10.2289 40.8446 12.5249 40.3884 12.8881 40.6316C13.9703 41.356 15.1271 41.9777 16.3446 42.4825C18.7026 43.4603 21.2883 44 24 44Z"/><path d="M16.6045 19.8201H33.3838"/><path d="M21.8467 15.7378L18.933 32.2622"/><path d="M28.8467 15.7378L25.933 32.2622"/><path d="M14.6045 28H31.3838"/>';
    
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

module.exports = Topic;
