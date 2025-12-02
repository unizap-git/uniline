'use strict';

var React = require('react');

function LoadingThree(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM29,16.2l2.2-2.2c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-2.2,2.2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8ZM10,24c0-1.2 0.8-2,2-2h3c1.2,0,2,0.8,2,2s-0.8,2-2,2h-3c-1.2,0-2-0.8-2-2ZM19,31.8l-2.2,2.2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l2.2-2.2c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8ZM19,19c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-2.2-2.2c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.2,2.2c0.8 0.8 0.8,2,0,2.8ZM26,36c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3ZM26,15c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3ZM33.8,33.8c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-2.2-2.2c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.2,2.2c0.8 0.8 0.8,2,0,2.8ZM36,26h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h3c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M24 12V15"/><path d="M32.4852 15.5147L30.3639 17.636"/><path d="M36 24H33"/><path d="M32.4852 32.4853L30.3639 30.364"/><path d="M24 36V33"/><path d="M15.5148 32.4853L17.6361 30.364"/><path d="M12 24H15"/><path d="M15.5148 15.5147L17.6361 17.636"/>';
    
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

module.exports = LoadingThree;
