'use strict';

var React = require('react');

function SafeRetrieval(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.6,7.2L24.6,2c-0.4,0-0.8,0-1.2,0L6.4,7.2c-0.8 0.2-1.4 1-1.4,2v10.6c0,12,7.4,22.4,18.4,26.2 0.2,0,0.4,0,0.6,0s0.4,0,0.6,0c11-3.8,18.4-14.4,18.4-26.2v-10.6c0-0.8-0.6-1.6-1.4-2ZM36.4,37.6c-0.4 0.4-0.8 0.4-1.4 0.4s-1.2-0.2-1.6-0.6l-5.4-6.4c-1.2 0.6-2.6 1-4,1-5,0-9-4-9-9s4-9,9-9,9,4,9,9-0.8,4-1.8,5.4l5.4,6.2c0.8 0.8 0.6,2-0.2,2.8Z" fill="__FILL_COLOR__"/>   <path d="M24.6,45.8l-1.4-3.8c9.4-3.2,15.6-12.2,15.6-22.4h4c0,12-7.4,22.4-18.4,26.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M7 9.12739L24.0082 4L41 9.12739V19.6424C41 30.6945 34.153 40.5063 24.0025 44C13.8492 40.5064 7 30.6923 7 19.6376V9.12739Z"/><path d="M24 30C27.866 30 31 26.866 31 23C31 19.134 27.866 16 24 16C20.134 16 17 19.134 17 23C17 26.866 20.134 30 24 30Z"/><path d="M29 29L35 36"/><path d="M41 19.6426C41 30.6946 34.153 40.5065 24.0024 44.0002"/>';
    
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

module.exports = SafeRetrieval;
