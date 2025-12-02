'use strict';

var React = require('react');

function Receipt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M11.2,4.2c0.8-0.4 1.6,0,2.2 0.4l2.6,2.6,2.6-2.6c0.8-0.8,2-0.8,2.8,0l2.6,2.6,2.6-2.6c0.8-0.8,2-0.8,2.8,0l2.6,2.6,2.6-2.6c0.8-0.8,2-0.8,2.8,0,0.4 0.4 0.6 0.8 0.6 1.4v36c0,1.2-0.8,2-2,2-0.6,0-1-0.2-1.4-0.6l-2.6-2.6-2.6,2.6c-0.8 0.8-2,0.8-2.8,0l-2.6-2.6-2.6,2.6c-0.8 0.8-2,0.8-2.8,0l-2.6-2.6-2.6,2.6c-0.8 0.8-2,0.8-2.8,0-0.4-0.4-0.6-0.8-0.6-1.4V6c0-0.8 0.4-1.6 1.2-1.8ZM18,14c-1.2,0-2,0.8-2,2s0.8,2,2,2h12c1.2,0,2-0.8,2-2s-0.8-2-2-2h-12ZM18,22c-1.2,0-2,0.8-2,2s0.8,2,2,2h12c1.2,0,2-0.8,2-2s-0.8-2-2-2h-12ZM18,30c-1.2,0-2,0.8-2,2s0.8,2,2,2h12c1.2,0,2-0.8,2-2s-0.8-2-2-2h-12Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18,16h12M18,24h12M18,32h12M12,6v36l4-4,4,4,4-4,4,4,4-4,4,4V6l-4,4-4-4-4,4-4-4-4,4-4-4Z"/>';
    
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

module.exports = Receipt;
