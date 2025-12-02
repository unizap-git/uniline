'use strict';

var React = require('react');

function BadgeCheck(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,4c-1.6,0-3.2 0.6-4.2 1.8l-1.8 1.8c-0.4 0.4-0.8 0.6-1.4 0.6h-2.6c-3.2,0-6,2.6-6,6h0v2.6c0,0.6-0.2 1-0.6 1.4l-1.8 1.8c-2.4,2.4-2.4,6.2,0,8.4l1.8 1.8c0.4 0.4 0.6 0.8 0.6 1.4v2.6c0,3.2,2.6,6,6,6h2.6c0.6,0,1 0.2 1.4 0.6l1.8 1.8c2.4,2.4,6.2,2.4,8.4,0l1.8-1.8c0.4-0.4 0.8-0.6 1.4-0.6h2.6c3.2,0,6-2.6,6-6v-2.6c0-0.6 0.2-1 0.6-1.4l1.8-1.8c2.4-2.4,2.4-6.2,0-8.4l-1.8-1.8c-0.4-0.4-0.6-0.8-0.6-1.4v-2.6c0-3.2-2.6-6-6-6h-2.6c-0.6,0-1-0.2-1.4-0.6l-1.8-1.8c-1.2-1.2-2.6-1.8-4.2-1.8ZM31.4,19.4c0.8-0.8 0.8-2,0-2.8-0.8-0.8-2-0.8-2.8,0,0,0,0,0,0,0l-8.6,8.6-2.6-2.6c-0.8-0.8-2-0.8-2.8,0-0.8 0.8-0.8,2,0,2.8l4,4c0.8 0.8,2,0.8,2.8,0l10-10h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16.1,24l4,4,9.9-9.9M39.1,28.6l1.8-1.8c1.5-1.5,1.5-4.1,0-5.6h0s-1.8-1.8-1.8-1.8c-.7-.7-1.2-1.8-1.2-2.8v-2.5c0-2.2-1.8-4-4-4h-2.5c-1.1,0-2.1-.4-2.8-1.2l-1.8-1.8c-1.5-1.5-4.1-1.5-5.6,0,0,0,0,0,0,0l-1.8,1.8c-.7.7-1.8,1.2-2.8,1.2h-2.5c-2.2,0-4,1.8-4,4,0,0,0,0,0,0v2.5c0,1.1-.4,2.1-1.2,2.8l-1.8,1.8c-1.5,1.5-1.5,4.1,0,5.6,0,0,0,0,0,0l1.8,1.8c.7.7,1.2,1.8,1.2,2.8v2.5c0,2.2,1.8,4,4,4h2.5c1.1,0,2.1.4,2.8,1.2l1.8,1.8c1.5,1.5,4.1,1.5,5.6,0h0s1.8-1.8,1.8-1.8c.7-.7,1.8-1.2,2.8-1.2h2.5c2.2,0,4-1.8,4-4v-2.5c0-1.1.4-2.1,1.2-2.8h0Z"/>';
    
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

module.exports = BadgeCheck;
