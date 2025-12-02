'use strict';

var React = require('react');

function DataFile(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.6,13.2l-9-10.4c-0.4-0.4-1-0.6-1.6-0.6H8c-1.2,0-2,0.8-2,2v40c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2V14.4c0-0.4,0-1-0.4-1.4ZM34,37H14c-1.2,0-2-0.8-2-2s0.4-1.4 1-1.6v-5.4c0-1.2 0.8-2,2-2h4v-3c0-1.2 0.8-2,2-2h4v-3c0-1.2 0.8-2,2-2h6c1.2,0,2,0.8,2,2v15.4c0.6 0.4 1 1 1 1.6,0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 44V4H31L40 14.5V44H8Z"/><rect x="15" y="28" width="6" height="7"/><path d="M14 35H34"/><rect x="21" y="23" width="6" height="12"/><rect x="27" y="18" width="6" height="17"/>';
    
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

module.exports = DataFile;
