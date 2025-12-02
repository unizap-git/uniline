'use strict';

var React = require('react');

function FileLock(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30,4l10,10" fill="none"/>   <g>     <path d="M26,23c0-0.6,0-2-2-2s-2,1.4-2,2v2h4v-2Z" fill="__FILL_COLOR__"/>     <path d="M40,12h-8V4c0-1.2-0.8-2-2-2H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V14c0-1.2-0.8-2-2-2ZM33,35c0,1.2-0.8,2-2,2h-14c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h1v-2c0-3,2-6,6-6s6,3,6,6v2h1c1.2,0,2,0.8,2,2v8Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 44H38C39.1046 44 40 43.1046 40 42V14H30V4H10C8.89543 4 8 4.89543 8 6V42C8 43.1046 8.89543 44 10 44Z"/><path d="M30 4L40 14"/><rect x="17" y="27" width="14" height="8"/><path d="M28 27V23C28 21.3431 27 19 24 19C21 19 20 21.3431 20 23V27"/>';
    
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

module.exports = FileLock;
