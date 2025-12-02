'use strict';

var React = require('react');

function BookOpenReader(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M18,12c0-3.4,2.6-6,6-6s6,2.6,6,6-2.6,6-6,6-6-2.6-6-6ZM22,19.2c-0.2,0-0.4,0-0.8-0.2-2.6-1-5-1.8-9.6-1.6-2,0-3.6 1.6-3.6,3.6v14.6c0,2.2 1.8,3.8,3.8,3.8,2.6,0,4,0.2,5.6 0.8 0.6,0,1.2 0.4 1.8 0.6h0c0.2,0,0.4,0,0.8 0.2 0.6 0.2 1.2 0.4,2,0.6,0,0,0-22.2,0-22.2ZM26,19.2v22.2c1.2-0.4,2-0.6,3-1 0.6-0.2 1.2-0.4 1.6-0.6 1.4-0.4,3-0.8,5.4-0.8 1,0,2-0.4,2.6-1 0.8-0.6 1.4-1.6 1.4-2.8v-14.6c0-1.2-0.6-2.2-1.2-2.8-0.6-0.6-1.6-1-2.6-1-4.6,0-6.8 0.8-9.4 1.6-0.2,0-0.6,0-0.8 0.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24.1,21.7v20.3M24.1,21.7c-5.6-1.6-7.2-3.1-13.8-3-1.1,0-1.9.9-1.9,1.9v16.4c0,1.1.9,2,2.1,1.9,6.3,0,7.8,1.5,13.7,3M24.1,21.7c5.6-1.6,7-3.1,13.6-3,1.1,0,2.1.9,2.1,1.9v16.4c0,1.1-1.1,2-2.3,1.9-6.3,0-7.6,1.5-13.5,3M28.6,10.5c0,2.5-2,4.5-4.5,4.5s-4.5-2-4.5-4.5,2-4.5,4.5-4.5,4.5,2,4.5,4.5Z"/>';
    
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

module.exports = BookOpenReader;
