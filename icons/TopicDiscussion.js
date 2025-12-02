'use strict';

var React = require('react');

function TopicDiscussion(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<polygon points="22.4 25 25.4 25 25.6 22 22.6 22 22.4 25" fill="__FILL_COLOR__"/>   <path d="M44,6H4c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h14.2l4.4,4.4c0.4 0.4 1 0.6 1.4 0.6s1,0,1.4-0.6l4.4-4.4h14.2c1.2,0,2-0.8,2-2V8c0-1.2-0.8-2-2-2ZM33,22h-3.4v3c0,0,2.4,0,2.4,0,1.2,0,2,0.8,2,2s-0.8,2-2,2h-2.8v3.2c-0.2 1-1.2 1.8-2.2 1.8s0,0,0,0c-1.2,0-2-1-1.8-2.2v-2.8c0,0-2.8,0-2.8,0v3.2c-0.2 1-1.2 1.8-2.2 1.8s0,0,0,0c-1.2,0-2-1-1.8-2.2v-2.8c0,0-3,0-3,0-1.2,0-2-0.8-2-2s0.8-2,2-2h3.4v-3c0,0-2.4,0-2.4,0-1.2,0-2-0.8-2-2s0.8-2,2-2h2.8v-3.2c0.2-1.2 1.2-2,2.2-1.8 1.2,0,2,1 1.8,2.2v2.8c0,0,2.8,0,2.8,0v-3.2c0.2-1.2 1.2-2,2.2-1.8 1.2,0,2,1 1.8,2.2v2.8c0,0,3,0,3,0,1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 8H4V38H19L24 43L29 38H44V8Z"/><path d="M21 15L20 32"/><path d="M28 15L27 32"/><path d="M33 20L16 20"/><path d="M32 27L15 27"/>';
    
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

module.exports = TopicDiscussion;
