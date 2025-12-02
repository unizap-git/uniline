'use strict';

var React = require('react');

function CubeFour(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42.4,12.2L25,2.2c-0.6-0.4-1.4-0.4-2,0L5.6,12.2c-0.6 0.4-1 1-1 1.8v20c0,0.8 0.4 1.4 1 1.8l17.4,10c0.4,0,0.6 0.2 1 0.2s0.6,0,1-0.2l17.4-10c0.6-0.4 1-1 1-1.8V14c0-0.8-0.4-1.4-1-1.8ZM10.8,20.8v-3.2c0-0.8 0.4-1.4 1-1.8l2.8-1.6c1-0.6,2.2-0.2,2.8 0.8 0.6 1 0.2,2.2-0.8,2.8l-1.8 1v2c0,1.2-0.8,2-2,2s-2-0.8-2-2ZM27.8,37.2l-2.8 1.6c-0.4,0-0.6 0.2-1 0.2s-0.6,0-1-0.2l-2.8-1.6c-1-0.6-1.2-1.8-0.8-2.8 0.6-1 1.8-1.2,2.8-0.8l1.8 1 1.8-1c1-0.6,2.2-0.2,2.8 0.8 0.6 1 0.2,2.2-0.8,2.8ZM36.2,31c-0.4 0.6-1 1-1.8 1s-0.6,0-1-0.2l-9.4-5.4-9.4,5.4c-1 0.6-2.2 0.2-2.8-0.8-0.6-1-0.2-2.2 0.8-2.8l9.4-5.4v-11.8c0-1.2 0.8-2,2-2s2,0.8,2,2v11.8l9.4,5.4c0.6 0.4 1 1 1 1.8s0,0.6-0.2 1ZM37.2,20.8c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2l-1.8-1c-1-0.6-1.2-1.8-0.8-2.8 0.6-1 1.8-1.2,2.8-0.8l2.8 1.6c0.6 0.4 1 1 1 1.8v3.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15.3399 9L6.67969 14V24V34L15.3399 39L24.0002 44L32.6605 39L41.3207 34V24V14L32.6605 9L24.0002 4L15.3399 9Z"/><path d="M24.0002 24L13.6079 30M24.0002 24V11V24ZM24.0002 24L34.3925 30L24.0002 24Z"/><path d="M26.8147 35.375L24.0001 37L21.1855 35.375"/><path d="M32.4438 15.875L35.2584 17.5V20.75"/><path d="M12.7417 20.75V17.5L15.5563 15.875"/>';
    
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

module.exports = CubeFour;
