'use strict';

var React = require('react');

function Monitor(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,14l-8,6.8v6.4l8,6.8V14Z" fill="none"/>   <path d="M36,8H4c-1.2,0-2,0.8-2,2v28c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2V10c0-1.2-0.8-2-2-2ZM24.2,25.6l-6,5c-0.4 0.4-0.8 0.4-1.2 0.4s-1.2-0.2-1.6-0.8c-0.8-0.8-0.6-2.2 0.2-2.8l4.2-3.4-4.2-3.4c-0.8-0.8-1-2-0.2-2.8 0.8-0.8,2-1,2.8-0.2l6,5c0.4 0.4 0.8 1 0.8 1.6s-0.2 1.2-0.8 1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="10" width="32" height="28"/><path fill-rule="evenodd" clip-rule="evenodd" d="M44 14L36 20.75V27.25L44 34V14Z"/><path d="M17 19L23 24L17 29"/>';
    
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

module.exports = Monitor;
