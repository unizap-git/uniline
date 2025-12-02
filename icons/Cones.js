'use strict';

var React = require('react');

function Cones(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.6,39L25.6,7c-0.8-1.2-2.6-1.2-3.4,0L2.4,39c-0.4 0.6-0.4 1.4,0,2,0.4 0.6 1 1 1.8 1h40c0.8,0,1.4-0.4 1.8-1 0.4-0.6 0.4-1.4,0-2ZM31.6,33.2c-0.4 0.6-1 0.8-1.6 0.8s-0.8,0-1.2-0.4l-4.8-3.2-4.8,3.2c-1 0.6-2.2 0.4-2.8-0.6-0.6-1-0.4-2.2 0.6-2.8l5.2-3.4v-5c0-1.2 0.8-2,2-2s2,0.8,2,2v5l5.2,3.4c1 0.6 1.2 1.8 0.6,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 8L4 40H44L24 8Z"/><path d="M30 32L24 28L18 32"/><path d="M24 28V22"/>';
    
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

module.exports = Cones;
