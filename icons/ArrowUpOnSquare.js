'use strict';

var React = require('react');

function ArrowUpOnSquare(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M23,3.4c0.6-0.6 1.6-0.6,2.2,0l6,6c0.6 0.6 0.6 1.6,0,2.2-0.6 0.6-1.4 0.6-2,0l-3.4-3.4v6.8h-3v-6.8l-3.4,3.4c-0.6 0.6-1.6 0.6-2.2,0-0.6-0.6-0.6-1.4,0-2,0,0,6-6,6-6ZM22.4,15v15c0,0.8 0.6 1.6 1.6 1.6s1.6-0.6 1.6-1.6v-15h7.6c3.4,0,6,2.6,6,6v18c0,3.4-2.6,6-6,6H15c-3.4,0-6-2.6-6-6v-18c0-3.4,2.6-6,6-6h7.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18.4,17h-2.8c-2.3,0-4.2,1.9-4.2,4.2v16.9c0,2.3,1.9,4.2,4.2,4.2h16.9c2.3,0,4.2-1.9,4.2-4.2v-16.9c0-2.3-1.9-4.2-4.2-4.2h-2.8M29.6,11.3l-5.6-5.6M24,5.7l-5.6,5.6M24,5.7v23.9"/>';
    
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

module.exports = ArrowUpOnSquare;
