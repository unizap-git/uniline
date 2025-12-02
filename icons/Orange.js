'use strict';

var React = require('react');

function Orange(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M26,13l3-4h-3l-2-2-2,2h-3l3,4" fill="none"/>   <path d="M39.6,15c-3.2-4.8-7.4-4.4-11.8-4.2-2.4,0-5.2,0-7.8,0-4.4-0.4-8.6-0.6-11.8,4.2-2.2,3.2-3.4,7.2-3.4,11,0,12,7.6,20,19,20s19-8,19-20-1.2-7.8-3.4-11ZM18,18c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM13,27c0-1.2 0.8-2,2-2s2,0.8,2,2-0.8,2-2,2-2-0.8-2-2ZM18,34c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM21,27c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 25.9999C41 35.9411 35 43.9999 24 43.9999C13 43.9999 7 35.9411 7 25.9999C7 22.3197 8.10446 18.8975 10 16.0465C13.2248 11.1965 17.7391 12.9999 24 12.9999C30.2609 12.9999 34.7752 11.1965 38 16.0465C39.8955 18.8975 41 22.3197 41 25.9999Z"/><path d="M26 13L29 9H26L24 7L22 9H19L22 13"/><circle cx="18" cy="20" r="2"/><circle cx="15" cy="27" r="2"/><circle cx="21" cy="25" r="2"/><circle cx="18" cy="32" r="2"/>';
    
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

module.exports = Orange;
