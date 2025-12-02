'use strict';

var React = require('react');

function VideoFile(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30,4l10,10" fill="none"/>   <path d="M40,12h-8V4c0-1.2-0.8-2-2-2H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V14c0-1.2-0.8-2-2-2ZM36,33c0,0.6-0.4 1.2-0.8 1.6-0.6 0.4-1.2 0.4-1.8 0.2l-3.8-1.4v0.6c0,1.2-0.8,2-2,2h-13.4c-1.2,0-2-0.8-2-2v-13c0-1.2 0.8-2,2-2h13.4c1.2,0,2,0.8,2,2v0.6l3.8-1.4c0.6-0.2 1.4,0,1.8 0.2 0.6 0.4 0.8 1 0.8 1.6v11Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 44H38C39.1046 44 40 43.1046 40 42V14H30V4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44Z"/><path d="M30 4L40 14"/><path d="M14 21H27.4928V24.5L34 22V33L27.4928 30.5V34H14V21Z"/>';
    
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

module.exports = VideoFile;
