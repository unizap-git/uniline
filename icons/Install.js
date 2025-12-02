'use strict';

var React = require('react');

function Install(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43,10.4s0,0,0,0l-5-6.6c-0.4-0.4-1-0.8-1.6-0.8H11.6c-0.6,0-1.2 0.2-1.6 0.8l-5,6.6s0,0,0,0c-0.6 0.6-1 1.6-1,2.6v27c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V13c0-1-0.4-1.8-1-2.6ZM33.4,28.4l-8,8c0,0-0.4 0.2-0.4 0.4,0,0,0,0,0,0-0.2,0-0.6,0-0.8,0s0,0,0,0,0,0,0,0c0,0,0,0-0.2,0,0,0-0.4,0-0.6,0-0.2,0-0.4-0.2-0.6-0.4l-8-8c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l4.6,4.6v-11.2c0-1.2 0.8-2,2-2s2,0.8,2,2v11.2l4.6-4.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8ZM11,9l1.6-2h22.8l1.6,2H11Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41.4004 11.551L36.3332 5H11.6666L6.58398 11.551"/><path d="M6 13C6 11.8954 6.89543 11 8 11H40C41.1046 11 42 11.8954 42 13V40C42 41.6569 40.6569 43 39 43H9C7.34315 43 6 41.6569 6 40V13Z"/><path d="M32 27L24 35L16 27"/><path d="M23.9917 19V35"/>';
    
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

module.exports = Install;
