'use strict';

var React = require('react');

function TipsOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,6H4c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h14.2l4.4,4.4c0.4 0.4 1 0.6 1.4 0.6s1,0,1.4-0.6l4.4-4.4h14.2c1.2,0,2-0.8,2-2V8c0-1.2-0.8-2-2-2ZM26,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-9c0-1.2 0.8-2,2-2s2,0.8,2,2v9ZM26,17c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 8H4V38H19L24 43L29 38H44V8Z"/><path d="M24 23V32"/><path d="M24 16V17"/>';
    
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

module.exports = TipsOne;
