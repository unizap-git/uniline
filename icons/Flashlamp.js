'use strict';

var React = require('react');

function Flashlamp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM31.8,24.8l-5,10c-0.4 0.8-1 1.2-1.8 1.2s-0.6,0-0.8-0.2c-1-0.4-1.4-1.6-0.8-2.6l3.6-7.2h-8.8c-0.6,0-1.4-0.4-1.8-1-0.4-0.6-0.4-1.4,0-2l5-10c0.4-1 1.6-1.4,2.6-0.8 1 0.4 1.4 1.6 0.8,2.6l-3.6,7.2h8.8c0.6,0,1.4 0.4 1.8 1 0.4 0.6 0.4 1.4,0,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="20"/><path d="M23 14L18 24H30L25 34"/>';
    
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

module.exports = Flashlamp;
