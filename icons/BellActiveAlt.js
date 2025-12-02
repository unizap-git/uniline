'use strict';

var React = require('react');

function BellActiveAlt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M34.2,25.2v-3.6c0-5-3.4-9.4-8.4-10.6,0,0,0,0,0-0.2v-4.8c0-1.2-0.8-2-2-2s-2,0.8-2,2v4.8s0,0,0,0.2c-4.8 1.2-8.4,5.6-8.4,10.6v3.6c0,4.8-3.8,6-3.8,8.4s0,2.4 1,2.4h25.8c1,0,1-1.2 1-2.4,0-2.4-3.8-3.6-3.8-8.4ZM7.8,23.6c-1.2,0-2-0.8-2-2,0-4.8 1.8-9.4,5-12.8 0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8c-2.6,2.8-4,6.4-4,10,0,1.2-0.8,2-2,2ZM40.2,23.6c-1.2,0-2-0.8-2-2,0-3.8-1.4-7.4-4-10-0.8-0.8-0.6-2,0-2.8 0.8-0.6,2-0.6,2.8,0,3.2,3.4,5,8,5,12.8,0,1.2-0.8,2-2,2ZM17.6,38c1.4,3.6,5.6,5.2,9,3.6 1.6-0.6,3-2,3.6-3.6h-12.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,11v-4.6M24,11c5.6.2,10.1,4.9,10,10.5v3.5c0,4.7,3.6,5.8,3.6,8.2s0,2.3-1.1,2.3H11.4c-1.1,0-1.1-1.2-1.1-2.3,0-2.3,3.6-3.5,3.6-8.2v-3.5c0-5.6,4.4-10.3,10-10.5ZM8.1,21.5c0-4.1,1.6-8.1,4.4-11.2M39.9,21.5c0-4.1-1.6-8.1-4.4-11.2M17.2,35.5c.4,3.7,3.8,6.4,7.5,6,3.2-.3,5.7-2.9,6-6h-13.5Z"/>';
    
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

module.exports = BellActiveAlt;
