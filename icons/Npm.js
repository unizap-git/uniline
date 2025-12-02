'use strict';

var React = require('react');

function Npm(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40,5.8H8c-1.2,0-2,0.8-2,2v32c0,1.2 0.8,2,2,2h16c1.2,0,2-0.8,2-2V15.8h6v24c0,1.2 0.8,2,2,2h6c1.2,0,2-0.8,2-2V7.8c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9.5,5.9h29c1.9,0,3.6,1.7,3.6,3.6v29c0,1.9-1.7,3.6-3.6,3.6h-5.3V15.1h-8.9v27h-14.5c-1.9,0-3.6-1.7-3.6-3.6V9.5c0-1.9,1.7-3.6,3.6-3.6h-.2Z"/>';
    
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

module.exports = Npm;
