'use strict';

var React = require('react');

function BellSnooze(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,4.4c-7.4,0-13.6,6-13.6,13.6v1.6c0,4-1.6,8-4.2,11-0.6 0.6-0.6 1.6,0,2.2,0,0,0.4 0.2 0.4 0.2,3 1.2,6.4,2,9.6,2.4-0.4,4.2,2.8,7.8,7,8s7.8-2.8,8-7c0-0.4,0-0.8,0-1,3.2-0.4,6.6-1.4,9.6-2.4 0.8-0.2 1.2-1.2 0.8-2,0,0,0-0.4-0.2-0.4-2.8-3-4.2-7-4.2-11v-1.6c0-7.4-6-13.6-13.6-13.6ZM19.6,36s0,0,0-0.2c3 0.2,6,0.2,9,0h0c0,2.6-2,4.8-4.4,4.8s-4.4-2-4.4-4.4ZM21,15c-0.8,0-1.6 0.6-1.6 1.6s0.6 1.6 1.6 1.6h3.2l-4.4,6.6c-0.4 0.6-0.2 1.6 0.4,2,0.2,0,0.6 0.2 0.8 0.2h6c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6h-3.2l4.4-6.6c0.4-0.6 0.2-1.6-0.4-2-0.2,0-0.6-0.2-0.8-0.2h-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M29.8,34.4c3.8-.5,7.6-1.4,11.2-2.7-3-3.4-4.7-7.8-4.7-12.3v-1.5c0-6.8-5.5-12.3-12.3-12.3s-12.3,5.5-12.3,12.3v1.5c0,4.6-1.7,8.9-4.7,12.3,3.5,1.3,7.3,2.2,11.2,2.7M29.8,34.4c-3.9.5-7.8.5-11.7,0M29.8,34.4c1,3.2-.7,6.7-4,7.7-3.2,1-6.7-.7-7.7-4-.4-1.2-.4-2.5,0-3.7M20.9,16.3h6.1l-6.1,9.2h6.1"/>';
    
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

module.exports = BellSnooze;
