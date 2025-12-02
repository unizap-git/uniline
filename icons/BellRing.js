'use strict';

var React = require('react');

function BellRing(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M34.2,25.2v-3.6c0-5-3.4-9.4-8.4-10.6,0,0,0,0,0-0.2v-4.8c0-1.2-0.8-2-2-2s-2,0.8-2,2v4.8s0,0,0,0.2c-4.8 1.2-8.4,5.6-8.4,10.6v3.6c0,4.8-3.8,6-3.8,8.4s0,2.4 1,2.4h25.8c1,0,1-1.2 1-2.4,0-2.4-3.8-3.6-3.8-8.4ZM12,12c-0.6,0-1-0.2-1.4-0.6l-2-2c-0.8-0.8-0.8-2,0-2.8 0.8-0.8,2-0.8,2.8,0l2,2c0.8 0.8 0.8,2,0,2.8-0.4 0.4-0.8 0.6-1.4 0.6ZM8,20h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,12c-1.2,0-2-0.8-2-2,0-0.6 0.2-1 0.6-1.4l2-2c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8,0,0,0,0,0,0l-2,2c-0.4 0.4-0.8 0.6-1.4 0.6ZM42,20h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM17.6,38c1.4,3.6,5.6,5.2,9,3.6 1.6-0.6,3-2,3.6-3.6h-12.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,10.8v-4.7M24,10.8c5.8.2,10.3,5,10.3,10.7v3.6c0,4.8,3.7,6,3.7,8.3s0,2.4-1.1,2.4H11.1c-1.1,0-1.1-1.2-1.1-2.4,0-2.4,3.7-3.6,3.7-8.4v-3.6c0-5.8,4.5-10.5,10.3-10.7ZM12,9.9l-2-2M8,17.9h-2M36,9.9l2-2M40,17.9h2M17.1,35.9c.4,3.8,3.8,6.6,7.7,6.2,3.3-.4,5.8-2.9,6.2-6.2h-13.8Z"/>';
    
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

module.exports = BellRing;
