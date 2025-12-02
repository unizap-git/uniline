'use strict';

var React = require('react');

function Chalkboard(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6,9.8c0-2,1.6-3.8,3.8-3.8h28.4c2.2,0,3.8 1.8,3.8,3.8v16.2h-6v-4c0-1.2-0.8-2-2-2h-8c-1.2,0-2,0.8-2,2v4H6V9.8ZM6,30v2.2c0,2,1.6,3.8,3.8,3.8h7l-2.2,2.8c-0.8 0.8-0.6,2.2 0.2,2.8 0.8 0.8,2.2 0.6,2.8-0.2l4.4-5.2h4.2l4.4,5.2c0.8 0.8,2,1,2.8 0.2 0.8-0.8 1-2,0.2-2.8l-2.2-2.8h7c2.2,0,3.8-1.8,3.8-3.8v-2.2H6Z" fill="__FILL_COLOR__"/>   <path d="M32,24v2h-4v-2h4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42.2,28.5H5.8M20.6,35.4l-5.7,6.8M27.4,35.4l5.7,6.8M7.8,35.4h32.3c1.1,0,2-.9,2-2.1V7.9c0-1.2-.9-2.1-2-2.1H7.8c-1.1,0-2,.9-2,2.1v25.3c0,1.2.9,2.1,2,2.1ZM26.3,28.5v-6.8h9.1v6.8h-9.1Z"/>';
    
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

module.exports = Chalkboard;
