'use strict';

var React = require('react');

function BellAlert(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M11.6,7c0.6-0.6 0.4-1.6,0-2.2-0.6-0.6-1.6-0.4-2,0-2.4,2.8-4,6.2-4.6,9.8,0,0.8 0.4 1.6 1.2 1.8 0.8,0,1.6-0.4 1.6-1.2 0.6-3 1.8-6,4-8.2ZM38.6,5c-0.6-0.6-1.4-0.6-2.2,0-0.6 0.6-0.6 1.4,0,2.2,0,0,0,0,0,0,2,2.4,3.4,5.2,4,8.2,0,0.8 1 1.4 1.8 1.2 0.8,0,1.4-1 1.2-1.8h0c-0.6-3.6-2.2-7-4.6-9.8h0Z" fill="__FILL_COLOR__"/>   <path d="M24,4.4c-7.4,0-13.6,6-13.6,13.6v1.6c0,4-1.6,8-4.2,11-0.6 0.6-0.6 1.6,0,2.2,0,0,0.4 0.2 0.4 0.2,3 1.2,6.4,2,9.6,2.4-0.4,4.2,2.8,7.8,7,8s7.8-2.8,8-7c0-0.4,0-0.8,0-1,3.2-0.4,6.6-1.4,9.6-2.4 0.8-0.2 1.2-1.2 0.8-2,0,0,0-0.4-0.2-0.4-2.8-3-4.2-7-4.2-11v-1.6c0-7.4-6-13.6-13.6-13.6ZM19.6,36s0,0,0-0.2c3 0.2,6,0.2,9,0h0c0,2.6-2,4.8-4.4,4.8s-4.4-2-4.4-4.4Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M29.8,34.3c3.8-.4,7.5-1.3,11.1-2.7-3-3.3-4.7-7.7-4.7-12.2v-1.5c0-6.7-5.4-12.2-12.2-12.2s-12.2,5.4-12.2,12.2v1.5c0,4.5-1.7,8.9-4.7,12.2,3.5,1.3,7.2,2.2,11.1,2.7M29.8,34.3c-3.8.5-7.7.5-11.6,0M29.8,34.3c1,3.2-.7,6.6-3.9,7.6-3.2,1-6.6-.7-7.6-3.9-.4-1.2-.4-2.5,0-3.7M6,14.9c.6-3.4,2.1-6.6,4.4-9.1M37.6,5.7c2.3,2.6,3.8,5.7,4.4,9.1"/>';
    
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

module.exports = BellAlert;
