'use strict';

var React = require('react');

function FileGif(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.4,12.6L31.4,2.6c-0.4-0.4-0.8-0.6-1.4-0.6H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V14c0-0.6-0.2-1-0.6-1.4ZM29,32v-3h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h5c1.2,0,2,0.8,2,2v7c0,1.2-0.8,2-2,2h-14c-1.2,0-2-0.8-2-2v-16c0-1.2 0.8-2,2-2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2h-12v12h10Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 4H30L40 14V42C40 43.1046 39.1046 44 38 44H10C8.89543 44 8 43.1046 8 42V6C8 4.89543 8.89543 4 10 4Z"/><path d="M31.0083 18H17V34H31.0083V27.0083H26"/>';
    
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

module.exports = FileGif;
