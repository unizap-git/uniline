'use strict';

var React = require('react');

function PersonChalkboard(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M32,20c0-1.2-0.8-2-2-2h-6v4h6c1.2,0,2-0.8,2-2Z" fill="__FILL_COLOR__"/>   <path d="M26,30v-4h4c3.4,0,6-2.6,6-6s-2.6-6-6-6h-4.6c0.4-1 0.6-2,0.6-3s0-2-0.4-3c0,0,0.4,0,0.4,0h14c1.2,0,2,0.8,2,2v18c0,1.2-0.8,2-2,2h-5l3.8,9.2c0.4 1,0,2.2-1,2.6-1 0.4-2.2,0-2.6-1l-3.6-8.8-3.6,8.8c-0.4 0.8-1.2 1.4-2.2 1.2 0.2-0.6 0.4-1.2 0.4-2v-5.2l2-4.8h-2ZM12,11c0-2.8,2.2-5,5-5s5,2.2,5,5-2.2,5-5,5-5-2.2-5-5Z" fill="__FILL_COLOR__"/>   <path d="M30,22h-8v18c0,1.2-0.8,2-2,2s-2-0.8-2-2v-8h-2v8c0,1.2-0.8,2-2,2s-2-0.8-2-2v-13.4l-2.4,3.6c-0.6 1-1.8 1.2-2.8 0.6-1-0.6-1.2-1.8-0.6-2.8l6-9c0-0.2 0.4-0.6 0.8-0.6 0.2,0,0.4,0,0.8-0.2,0,0,0,0,0.2,0h16c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M26.8,8.2h15.8v20.4h-15.8M13.3,19.5l-6.8,10.2M13.3,19.5v11.3M13.3,19.5h6.8M20,19.5h11.3M20,19.5v11.3M13.3,30.8h6.8M13.3,30.8v11.3M20,30.8v11.3M33.6,28.5l5.7,13.6M32.5,28.5l-5.7,13.6M20,9.3c0,1.9-1.5,3.4-3.4,3.4s-3.4-1.5-3.4-3.4,1.5-3.4,3.4-3.4,3.4,1.5,3.4,3.4Z"/>';
    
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

module.exports = PersonChalkboard;
