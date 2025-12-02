'use strict';

var React = require('react');

function Mounted(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M9 7L21 7" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 7H39" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 36H16C14.3431 36 13 34.6569 13 33L13 24C13 19.5817 16.5817 16 21 16L27 16C31.4183 16 35 19.5817 35 24V33C35 34.6569 33.6569 36 32 36H29" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="7" r="3" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4"/><path d="M29 35V36.4C29 37.2837 28.2837 38 27.4 38H20.6C19.7163 38 19 37.2837 19 36.4V35C19 32.2386 21.2386 30 24 30C26.7614 30 29 32.2386 29 35Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 38V41C21 42.6569 22.3431 44 24 44C25.6569 44 27 42.6569 27 41V38" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9 7L21 7"/><path d="M27 7H39"/><path d="M19 36H16C14.3431 36 13 34.6569 13 33L13 24C13 19.5817 16.5817 16 21 16L27 16C31.4183 16 35 19.5817 35 24V33C35 34.6569 33.6569 36 32 36H29"/><circle cx="24" cy="7" r="3"/><path d="M29 35V36.4C29 37.2837 28.2837 38 27.4 38H20.6C19.7163 38 19 37.2837 19 36.4V35C19 32.2386 21.2386 30 24 30C26.7614 30 29 32.2386 29 35Z"/><path d="M21 38V41C21 42.6569 22.3431 44 24 44C25.6569 44 27 42.6569 27 41V38"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Mounted;
