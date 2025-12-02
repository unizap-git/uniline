'use strict';

var React = require('react');

function ArrowUpOnSquareStack(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M20,2c0.6-0.6 1.6-0.6,2.2,0l6,6c0.6 0.6 0.6 1.6,0,2.2-0.6 0.6-1.4 0.6-2,0l-3.4-3.4v6.8h-3v-6.8l-3.4,3.4c-0.6 0.6-1.6 0.6-2.2,0-0.6-0.6-0.6-1.4,0-2,0,0,6-6,6-6ZM19.6,13.6v12c0,0.8 0.6 1.6 1.6 1.6s1.6-0.6 1.6-1.6v-12h6c3.4,0,6,2.6,6,6v15c0,3.4-2.6,6-6,6h-15c-3.4,0-6-2.6-6-6v-15c0-3.4,2.6-6,6-6h6Z" fill="__FILL_COLOR__"/>   <path d="M14.4,43.6c1 1.8,3,3,5.2,3h15c3.4,0,6-2.6,6-6v-15c0-2.2-1.2-4.2-3-5.2v14.2c0,5-4,9-9,9h-14.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16.3,16.3h-1.3c-2.1,0-3.9,1.7-3.9,3.9v12.9c0,2.1,1.7,3.9,3.9,3.9h12.9c2.1,0,3.9-1.7,3.9-3.9v-12.9c0-2.1-1.7-3.9-3.9-3.9h-1.3M26.6,11.1l-5.2-5.2M21.4,5.9l-5.2,5.2M21.4,5.9v19.4M31.7,21.4h1.3c2.1,0,3.9,1.7,3.9,3.9v12.9c0,2.1-1.7,3.9-3.9,3.9h-12.9c-2.1,0-3.9-1.7-3.9-3.9v-1.3"/>';
    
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

module.exports = ArrowUpOnSquareStack;
