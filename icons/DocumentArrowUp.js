'use strict';

var React = require('react');

function DocumentArrowUp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M11.2,3h6.8c4.2,0,7.6,3.4,7.6,7.6v3.8c0,2,1.6,3.8,3.8,3.8h3.8c4.2,0,7.6,3.4,7.6,7.6v15.8c0,2-1.6,3.8-3.8,3.8H11.2c-2,0-3.8-1.6-3.8-3.8h0V6.8c0-2,1.6-3.8,3.8-3.8ZM25,23c-0.6-0.6-1.6-0.6-2.2,0l-6,6c-0.6 0.6-0.6 1.6,0,2.2 0.6 0.6 1.6 0.6,2.2,0,0,0,0,0,0,0l3.4-3.4v8.4c0,0.8 0.6 1.6 1.6 1.6s1.6-0.6 1.6-1.6v-8.4l3.4,3.4c0.6 0.6 1.6 0.6,2.2,0,0.6-0.6 0.6-1.6,0-2.2,0,0,0,0,0,0,0,0-6-6-6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M28.4,10.4c0-2.6-1-5-2.6-6.8,6.8 1.8,12.2,7.2,14,14-2-1.6-4.4-2.6-6.8-2.6h-3.8c-0.4,0-0.8-0.4-0.8-0.8v-3.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M37.9,28.2v-4.9c0-3.4-2.8-6.2-6.2-6.2h-2.8c-1.1,0-2.1-.9-2.1-2.1h0v-2.8c0-3.4-2.8-6.2-6.2-6.2h-3.5M29.5,28.2l-5.5-5.5M24,22.6l-5.5,5.5M24,22.6v11.1M21.2,6h-9c-1.1,0-2.1.9-2.1,2.1v31.9c0,1.1.9,2.1,2.1,2.1h23.6c1.1,0,2.1-.9,2.1-2.1v-17.3c0-9.2-7.4-16.6-16.6-16.6Z"/>';
    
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

module.exports = DocumentArrowUp;
