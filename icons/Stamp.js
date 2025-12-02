'use strict';

var React = require('react');

function Stamp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44.6,22.8l-2-2.6,2-2.6c0.6-0.8 0.6-1.6,0-2.4l-2-2.6,2-2.6c0.6-0.8 0.6-2,0-2.6l-3.8-3.8c-0.8-0.8-1.8-0.8-2.6,0l-2.6,2-2.6-2c-0.8-0.6-1.6-0.6-2.4,0l-2.6,2-2.6-2c-0.8-0.6-1.6-0.6-2.4,0l-2.6,2-2.6-2c-0.8-0.6-1.6-0.6-2.4,0l-2.6,2-2.6-2c-0.8-0.6-2-0.6-2.6,0l-3.8,3.8c-0.8 0.8-0.8 1.8,0,2.6l2,2.6-2,2.6c-0.6 0.8-0.6 1.6,0,2.4l2,2.6-2,2.6c-0.6 0.8-0.6 1.6,0,2.4l2,2.6-2,2.6c-0.6 0.8-0.6 1.6,0,2.4l2,2.6-2,2.6c-0.6 0.8-0.6,2,0,2.6l3.8,3.8c0.4 0.4 0.8 0.6 1.4 0.6s0.8,0,1.2-0.4l2.6-2,2.6,2c0.8 0.6 1.6 0.6,2.4,0l2.6-2,2.6,2c0.8 0.6 1.6 0.6,2.4,0l2.6-2,2.6,2c0.8 0.6 1.6 0.6,2.4,0l2.6-2,2.6,2c0.8 0.6,2,0.6,2.6,0l3.8-3.8c0.8-0.8 0.8-1.8,0-2.6l-2-2.6,2-2.6c0.6-0.8 0.6-1.6,0-2.4l-2-2.6,2-2.6c0.6-0.8 0.6-1.6,0-2.4ZM24,35c-6,0-11-5-11-11s5-11,11-11,11,5,11,11-5,11-11,11Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 8.8L8.8 5L12.6 7.85L16.4 5L20.2 7.85L24 5L27.8 7.85L31.6 5L35.4 7.85L39.2 5L43 8.8L40.15 12.6L43 16.4L40.15 20.2L43 24L40.15 27.8L43 31.6L40.15 35.4L43 39.2L39.2 43L35.4 40.15L31.6 43L27.8 40.15L24 43L20.2 40.15L16.4 43L12.6 40.15L8.8 43L5 39.2L7.85 35.4L5 31.6L7.85 27.8L5 24L7.85 20.2L5 16.4L7.85 12.6L5 8.8Z"/><circle cx="24" cy="24" r="9"/>';
    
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

module.exports = Stamp;
