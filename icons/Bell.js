'use strict';

var React = require('react');

function Bell(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M34.2,25.2v-3.6c0-5-3.4-9.4-8.4-10.6,0,0,0,0,0-0.2v-4.8c0-1.2-0.8-2-2-2s-2,0.8-2,2v4.8s0,0,0,0.2c-4.8 1.2-8.4,5.6-8.4,10.6v3.6c0,4.8-3.8,6-3.8,8.4s0,2.4 1,2.4h25.8c1,0,1-1.2 1-2.4,0-2.4-3.8-3.6-3.8-8.4ZM17.6,38c1.4,3.6,5.6,5.2,9,3.6 1.6-0.6,3-2,3.6-3.6h-12.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,10.7v-4.7M24,10.7c5.8.2,10.3,5,10.3,10.7v3.6c0,4.8,3.7,6,3.7,8.4s0,2.6-1.1,2.6H11.1c-1.1,0-1.1-1.4-1.1-2.6,0-2.4,3.7-3.6,3.7-8.4v-3.6c0-5.8,4.5-10.5,10.3-10.7ZM17.5,36c.2,1.7.6,3.1,1.9,4.2,2.6,2.4,6.6,2.4,9.3,0,1.3-1.1,2.5-2.5,2.7-4.2h-13.8Z"/>';
    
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

module.exports = Bell;
