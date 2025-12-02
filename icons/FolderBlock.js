'use strict';

var React = require('react');

function FolderBlock(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,10h-16l-4.4-5.2c-0.4-0.4-1-0.8-1.6-0.8H7c-2.2,0-4,1.8-4,4v32c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4V14c0-2.2-1.8-4-4-4ZM25,36c-5,0-9-4-9-9s4-9,9-9,9,4,9,9-4,9-9,9Z" fill="__FILL_COLOR__"/>   <path d="M23,31c-0.6,0-1,0-1.4-0.6-0.8-0.8-0.8-2,0-2.8l4-4c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-4,4c-0.4 0.4-1 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 8C5 6.89543 5.89543 6 7 6H19L24 12H41C42.1046 12 43 12.8954 43 14V40C43 41.1046 42.1046 42 41 42H7C5.89543 42 5 41.1046 5 40V8Z"/><circle cx="25" cy="27" r="7"/><path d="M27 25L23 29"/>';
    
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

module.exports = FolderBlock;
