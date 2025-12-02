'use strict';

var React = require('react');

function ArrowDownOnSquareStack(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M19.6,13.6h-6c-3.4,0-6,2.6-6,6v15c0,3.4,2.6,6,6,6h15c3.4,0,6-2.6,6-6v-15c0-3.4-2.6-6-6-6h-6V3c0-0.8-0.6-1.6-1.6-1.6s-1.6 0.6-1.6 1.6v10.4ZM19.6,13.6h3v11.4l3.4-3.4c0.6-0.6 1.6-0.6,2.2,0s0.6 1.6,0,2.2c0,0,0,0,0,0l-6,6c-0.6 0.6-1.6 0.6-2.2,0l-6-6c-0.6-0.6-0.6-1.6,0-2.2s1.6-0.6,2.2,0c0,0,0,0,0,0l3.4,3.4s0-11.4,0-11.4Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M14.4,43.6c1 1.8,3,3,5.2,3h15c3.4,0,6-2.6,6-6v-15c0-2.2-1.2-4.2-3-5.2v14.2c0,5-4,9-9,9h-14.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16.2,16.2h-1.3c-2.1,0-3.9,1.7-3.9,3.9v13c0,2.1,1.7,3.9,3.9,3.9h13c2.1,0,3.9-1.7,3.9-3.9v-13c0-2.1-1.7-3.9-3.9-3.9h-1.3M16.2,22.7l5.2,5.2M21.4,27.9l5.2-5.2M21.4,27.9V5.9M31.8,21.4h1.3c2.1,0,3.9,1.7,3.9,3.9v13c0,2.1-1.7,3.9-3.9,3.9h-13c-2.1,0-3.9-1.7-3.9-3.9v-1.3"/>';
    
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

module.exports = ArrowDownOnSquareStack;
