'use strict';

var React = require('react');

function ArrowLeftEndOnRectangle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15,7.6c-1.6,0-3 1.4-3,3v27c0,1.6 1.4,3,3,3h12c1.6,0,3-1.4,3-3v-7.6c0-0.8 0.6-1.6 1.6-1.6s1.6 0.6 1.6 1.6v7.6c0,3.4-2.6,6-6,6h-12c-3.4,0-6-2.6-6-6V10.4c0-3.4,2.6-6,6-6h12c3.4,0,6,2.6,6,6v7.6c0,0.8-0.6 1.6-1.6 1.6s-1.6-0.6-1.6-1.6v-7.6c0-1.6-1.4-3-3-3h-12ZM25,17c0.6 0.6 0.6 1.6,0,2.2l-3.4,3.4h21.8c0.8,0,1.6 0.6 1.6 1.6s-0.6 1.6-1.6 1.6h-21.8l3.4,3.4c0.6 0.6 0.6 1.6,0,2.2s-1.6 0.6-2.2,0c0,0,0,0,0,0l-6-6c-0.6-0.6-0.6-1.6,0-2.2l6-6c0.6-0.6 1.6-0.6,2.2,0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M30,18v-7.5c0-2.5-2-4.5-4.5-4.5h-12c-2.5,0-4.5,2-4.5,4.5v27c0,2.5,2,4.5,4.5,4.5h12c2.5,0,4.5-2,4.5-4.5v-7.5M22.5,18l-6,6M16.5,24l6,6M16.5,24h25.5"/>';
    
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

module.exports = ArrowLeftEndOnRectangle;
