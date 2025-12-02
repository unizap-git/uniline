'use strict';

var React = require('react');

function MessageEmoji(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,5H4c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h5v3c0,0.6 0.4 1.4 1 1.8 0.4,0,0.6 0.2 1 0.2s0.6,0,0.8-0.2l9.6-4.8h22.6c1.2,0,2-0.8,2-2V7c0-1.2-0.8-2-2-2ZM15,16c0-1.2 0.8-2,2-2s2,0.8,2,2v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1ZM32.8,25.8c0,0.2-2.6,5.2-8.8,5.2s-8.6-4.8-8.8-5.2c-0.4-1,0-2.2 0.8-2.6 1-0.4,2.2,0,2.6 0.8,0,0,1.6,2.8,5.2,2.8s5.2-2.8,5.2-3c0.6-1 1.8-1.4,2.6-0.8 1 0.6 1.4 1.6 0.8,2.6ZM33,17c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 7H4V37H11V42L21 37H44V7Z"/><path d="M31 16V17"/><path d="M17 16V17"/><path d="M31 25C31 25 29 29 24 29C19 29 17 25 17 25"/>';
    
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

module.exports = MessageEmoji;
