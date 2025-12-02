'use strict';

var React = require('react');

function Bib(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M31.6,2.6c-2.8-0.8-5.2-0.4-6.4 1.4-2,2.8 0.2,5 1.6,6.2s2.2,2.2,2.2,3.8c0,3.2-3.2,4-5,4s-5-0.8-5-4,0.8-2.8 1.8-4c1-1.2,2.8-3.4 1-6.2-1.2-1.6-3.4-2.2-5.8-1.4-4.8 1.4-9.8,6.6-9.8,13.6v16c0,9.6,9,14,17.6,14s18.4-4.4,18.4-14v-16c0-6.8-5.4-12-10.4-13.4ZM30.4,33.4l-5,5c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-5-5c-0.8-0.8-0.8-2,0-2.8l5-5c0.8-0.8,2-0.8,2.8,0l5,5c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M31 14.0001C31 22.0002 17 22.0002 17 14.0001C17 9.00016 22 8.00008 20 5.0001C18 2.0001 8 7.00005 8 16.0001V32C8 40.5 16.5 44 23.5 44C30.5 44.0001 40 41.0001 40 32V16.0002C40 7.00016 29 2.00012 27 5.0001C25 8.00008 31 9.00016 31 14.0001Z"/><path d="M19 32L24 27L29 32L24 37L19 32Z"/>';
    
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

module.exports = Bib;
