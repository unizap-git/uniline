'use strict';

var React = require('react');

function EnterKeyOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43,3h-20c-1.2,0-2,0.8-2,2v16H5c-1.2,0-2,0.8-2,2v20c0,1.2 0.8,2,2,2h38c1.2,0,2-0.8,2-2V5c0-1.2-0.8-2-2-2ZM35,33c0,1.2-0.8,2-2,2h-15.2l0.6 0.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-4-4c0,0-0.4-0.4-0.4-0.6-0.2-0.4-0.2-1,0-1.6,0-0.2 0.2-0.4 0.4-0.6l4-4c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-0.6 0.6h13.2V13c0-1.2 0.8-2,2-2s2,0.8,2,2v20Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M23 23V5H43V43H5V23H23Z"/><path d="M33 13V33H13"/><path d="M17 29L13 33L17 37"/>';
    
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

module.exports = EnterKeyOne;
