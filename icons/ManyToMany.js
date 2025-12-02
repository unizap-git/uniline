'use strict';

var React = require('react');

function ManyToMany(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,5H6c-2.2,0-4,1.8-4,4v30c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V9c0-2.2-1.8-4-4-4ZM20,30c0,0.8-0.6 1.6-1.4,2,0,0-0.4,0-0.6,0-0.6,0-1.2-0.4-1.6-0.8l-4.4-6.6v5.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-12c0-0.8 0.6-1.6 1.4-2,0.8-0.2 1.8,0,2.2 0.8l4.4,6.6v-5.4c0-1.2 0.8-2,2-2s2,0.8,2,2v12ZM26,28c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1ZM26,21c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1ZM40,30c0,0.8-0.6 1.6-1.4,2,0,0-0.4,0-0.6,0-0.6,0-1.2-0.4-1.6-0.8l-4.4-6.6v5.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-12c0-0.8 0.6-1.6 1.4-2,0.8-0.2 1.8,0,2.2 0.8l4.4,6.6v-5.4c0-1.2 0.8-2,2-2s2,0.8,2,2v12Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 7H6C4.89543 7 4 7.89543 4 9V39C4 40.1046 4.89543 41 6 41H42C43.1046 41 44 40.1046 44 39V9C44 7.89543 43.1046 7 42 7Z"/><path d="M30 30V18L38 30V18"/><path d="M10 30V18L18 30V18"/><path d="M24 20V21"/><path d="M24 27V28"/>';
    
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

module.exports = ManyToMany;
