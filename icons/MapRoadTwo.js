'use strict';

var React = require('react');

function MapRoadTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,2H6c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V6c0-2.2-1.8-4-4-4ZM38.6,27.8l-2.2 0.8,2.4,6.6c0.4 1,0,2.2-1.2,2.6-0.2,0-0.4,0-0.8,0-0.8,0-1.6-0.4-1.8-1.2l-2.4-6.6-22,7.8c-0.2,0-0.4,0-0.6,0-0.8,0-1.6-0.6-1.8-1.4-0.4-1,0-2.2 1.2-2.6l28-10c1-0.4,2.2,0,2.6 1.2 0.4 1,0,2.2-1.2,2.6ZM9.4,27.2l1.8-0.6c1-0.4,2.2,0,2.6 1.2s0,2.2-1.2,2.6l-1.8 0.6c-0.2,0-0.4,0-0.6,0-0.8,0-1.6-0.6-1.8-1.4-0.4-1,0-2.2 1.2-2.6ZM16.8,24.4l1.8-0.6c1-0.4,2.2,0,2.6 1.2 0.4 1,0,2.2-1.2,2.6l-1.8 0.6c-0.2,0-0.4,0-0.6,0-0.8,0-1.6-0.6-1.8-1.4-0.4-1,0-2.2 1.2-2.6ZM24.4,21.8l1.8-0.6c1-0.4,2.2,0,2.6 1.2 0.4 1,0,2.2-1.2,2.6l-1.8 0.6c-0.2,0-0.4,0-0.6,0-0.8,0-1.6-0.6-1.8-1.4-0.4-1,0-2.2 1.2-2.6ZM32,19l1.8-0.6c1-0.4,2.2,0,2.6 1.2 0.4 1,0,2.2-1.2,2.6l-1.8 0.6c-0.2,0-0.4,0-0.6,0-0.8,0-1.6-0.6-1.8-1.4-0.4-1,0-2.2 1.2-2.6ZM38.6,13.8l-28,10c-0.2,0-0.4,0-0.6,0-0.8,0-1.6-0.6-1.8-1.4-0.4-1,0-2.2 1.2-2.6l4.4-1.6-2.6-6.8c-0.4-1,0-2.2 1.2-2.6 1-0.4,2.2,0,2.6 1.2l2.6,7,19.8-7c1-0.4,2.2,0,2.6 1.2 0.4 1,0,2.2-1.2,2.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 4H6C4.89543 4 4 4.89543 4 6V42C4 43.1046 4.89543 44 6 44H42C43.1046 44 44 43.1046 44 42V6C44 4.89543 43.1046 4 42 4Z"/><path d="M10 22L38 12"/><path d="M10 29L38 19" stroke-dasharray="2 6"/><path d="M10 36L38 26"/><path d="M16 19L13 11"/><path d="M37 36L34 28"/>';
    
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

module.exports = MapRoadTwo;
