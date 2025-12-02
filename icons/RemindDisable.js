'use strict';

var React = require('react');

function RemindDisable(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M10,38v-20c0-7.8,6.2-14,14-14s14,6.2,14,14v20M4,38h40" fill="none"/>   <path d="M24,44c2.8,0,5-2.2,5-5v-1h-10v1c0,2.8,2.2,5,5,5Z" fill="__FILL_COLOR__"/>   <path d="M24,4c-7.8,0-14,6.2-14,14v20h28v-20c0-7.8-6.2-14-14-14ZM30.4,25.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-3.6-3.6-3.6,3.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l3.6-3.6-3.6-3.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l3.6,3.6,3.6-3.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-3.6,3.6,3.6,3.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 4C16.268 4 10 10.268 10 18V38H38V18C38 10.268 31.732 4 24 4Z"/><path d="M10 38V18C10 10.268 16.268 4 24 4C31.732 4 38 10.268 38 18V38M4 38H44"/><path d="M24 44C26.7614 44 29 41.7614 29 39V38H19V39C19 41.7614 21.2386 44 24 44Z"/><path d="M19 17L29 27"/><path d="M29 17L19 27"/>';
    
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

module.exports = RemindDisable;
