'use strict';

var React = require('react');

function MapTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,8H4c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V10c0-1.2-0.8-2-2-2ZM39,32.4c1 0.6 1.2 1.8 0.6,2.8-0.4 0.6-1 1-1.6 1s-0.8,0-1-0.4l-7.4-4.8-3.8,5.2c-0.4 0.6-1 0.8-1.6 0.8s-0.8,0-1.2-0.4c-0.8-0.6-1-2-0.4-2.8l3.8-5-6.4-4-8.2,10.6c-0.4 0.6-1 0.8-1.6 0.8s-0.8,0-1.2-0.4c-0.8-0.6-1-2-0.4-2.8l8-10.2-7.4-4.8c-1-0.6-1.2-1.8-0.6-2.8 0.6-1 1.8-1.2,2.8-0.6l7.8,5,3.6-4.6c0.6-0.8,2-1,2.8-0.4 0.8 0.6 1,2,0.4,2.8l-3.4,4.2,6.2,4,7.8-10.8c0.6-0.8,2-1,2.8-0.4 0.8 0.6 1,2,0.4,2.8l-7.8,10.4,7.2,4.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 10H4V40H44V10Z"/><path d="M10 16L38 34"/><path d="M38 16L24 35"/><path d="M24 16L10 34"/>';
    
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

module.exports = MapTwo;
