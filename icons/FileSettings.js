'use strict';

var React = require('react');

function FileSettings(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30,4l10,10" fill="none"/>   <path d="M40,12h-8V4c0-1.2-0.8-2-2-2H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V14c0-1.2-0.8-2-2-2ZM32,29h-1.4c0,0.4-0.4 0.8-0.6 1.4l1.4 1.4c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-1.4-1.4c-0.4 0.2-0.8 0.4-1.4 0.6v1.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1.4c-0.4,0-1-0.4-1.4-0.6l-1.4 1.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l1.6-1.6c0-0.4-0.4-0.8-0.4-1.2h-1.4c-1.2,0-2-0.8-2-2s0.8-2,2-2h1.4c0-0.4 0.4-0.8 0.6-1.4l-1.2-1.2c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l1.2 1.2c0.4-0.2 0.8-0.4 1.4-0.6v-1.4c0-1.2 0.8-2,2-2s2,0.8,2,2v1.4c0.4,0,0.8 0.2 1.2 0.4l1.2-1.2c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-1.2 1.2c0.2 0.4 0.4 1 0.6 1.4h1.4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 44H38C39.1046 44 40 43.1046 40 42V14H30V4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44Z"/><path d="M30 4L40 14"/><circle cx="24" cy="27" r="5"/><path d="M24 19V22"/><path d="M24 32V35"/><path d="M29.8281 21L27.7068 23.1213"/><path d="M19.8281 31L17.7068 33.1213"/><path d="M18 21L20.1213 23.1213"/><path d="M28 31L30.1213 33.1213"/><path d="M16 27H17.5H19"/><path d="M29 27H30.5H32"/>';
    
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

module.exports = FileSettings;
