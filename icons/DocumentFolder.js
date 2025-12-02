'use strict';

var React = require('react');

function DocumentFolder(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M10,6l8,1-3.6,35-8.4-1L10,6Z" fill="__FILL_COLOR__"/>   <path d="M42,4h-20c-1.2,0-2,0.8-2,2v36c0,1.2 0.8,2,2,2h20c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM29,18c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3ZM39,18c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M32 6H22V42H32V6Z"/><path d="M42 6H32V42H42V6Z"/><path d="M10 6L18 7L14.5 42L6 41L10 6Z"/><path d="M37 18V15"/><path d="M27 18V15"/>';
    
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

module.exports = DocumentFolder;
