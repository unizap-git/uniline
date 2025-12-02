'use strict';

var React = require('react');

function Milk(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M37.4,17.4l-4.6-7.6c-0.4-0.6-1-1-1.6-1h-14c-0.6,0-1.4 0.4-1.6 1l-4.6,7.6c-0.4 0.6-0.6 1.4-0.6,2.2v22.4c0,2.2 1.8,4,4,4h20c2.2,0,4-1.8,4-4v-22.4c0-0.8-0.2-1.4-0.6-2.2ZM31,33c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3.4l-1.4 1.8c-0.8 1-2.4 1-3,0l-1.4-1.8v3.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-9c0-0.8 0.6-1.6 1.4-1.8 0.8-0.2 1.6,0,2.2 0.6l3.4,4.2,3.4-4.2c0.6-0.6 1.4-0.8,2.2-0.6 0.8 0.2 1.4 1 1.4 1.8v9Z" fill="__FILL_COLOR__"/>   <path d="M17,4h14v7h-14v-7Z" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12 19.5736C12 19.1988 12.1053 18.8315 12.304 18.5136L17 11H31L35.696 18.5136C35.8947 18.8315 36 19.1988 36 19.5736V42C36 43.1046 35.1046 44 34 44H14C12.8954 44 12 43.1046 12 42V19.5736Z"/><path d="M19 33V24L24 30L29 24V33"/><path d="M17 4H31V11H17V4Z"/>';
    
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

module.exports = Milk;
