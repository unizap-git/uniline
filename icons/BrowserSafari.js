'use strict';

var React = require('react');

function BrowserSafari(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <polygon points="18.2 29.8 27 27 29.8 18.2 21 21 18.2 29.8" fill="__FILL_COLOR__"/>     <path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM34.8,15.6l-4.4,13.6c0,0.6-0.6 1-1.2 1.2l-13.6,4.4c-0.2,0-0.4,0-0.6,0-0.6,0-1-0.2-1.4-0.6-0.6-0.6-0.8-1.4-0.4-2l4.4-13.6c0-0.6 0.6-1 1.2-1.2l13.6-4.4c0.8-0.2 1.6,0,2,0.4 0.6 0.6 0.8 1.4 0.4,2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M24,26c1.2,0,2-0.8,2-2s-0.8-2-2-2-2,0.8-2,2,0.8,2,2,2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M15 33L19.5 19.5L33 15L28.5 28.5L15 33Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24 26C25.1046 26 26 25.1046 26 24C26 22.8954 25.1046 22 24 22C22.8954 22 22 22.8954 22 24C22 25.1046 22.8954 26 24 26Z"/>';
    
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

module.exports = BrowserSafari;
