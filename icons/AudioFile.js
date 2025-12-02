'use strict';

var React = require('react');

function AudioFile(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.6,13.2l-9-10.4c-0.4-0.4-1-0.6-1.6-0.6H8c-1.2,0-2,0.8-2,2v40c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2V14.4c0-0.4,0-1-0.4-1.4ZM32.8,15.8l-4.8,2.4v13.2c0,4.2-3.4,7.6-7.6,7.6s-7.6-3.4-7.6-7.6,3.4-7.6,7.6-7.6,2.4 0.4,3.6 1v-8c0-0.8 0.4-1.4 1.2-1.8l6-3c1-0.4,2.2,0,2.6 1 0.4 1,0,2.2-1,2.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 44V4H31L40 14.5V44H8Z"/><path d="M32 14L26 16.9688V31.5"/><circle cx="20.5" cy="31.5" r="5.5"/>';
    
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

module.exports = AudioFile;
