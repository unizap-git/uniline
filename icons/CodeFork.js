'use strict';

var React = require('react');

function CodeFork(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M10,12c0-3.4,2.6-6,6-6,3.4,0,6,2.6,6,6,0,2.6-1.6,4.8-4,5.6v2.4c0,1.2 0.8,2,2,2h8c1.2,0,2-0.8,2-2v-2.4c-3.2-1.2-4.8-4.6-3.6-7.6 1.2-3.2,4.6-4.8,7.6-3.6s4.8,4.6,3.6,7.6c-0.6 1.8-2,3-3.6,3.6v2.4c0,3.4-2.6,6-6,6h-2v4.4c3.2 1.2,4.8,4.6,3.6,7.6-1.2,3.2-4.6,4.8-7.6,3.6s-4.8-4.6-3.6-7.6c0.6-1.8,2-3,3.6-3.6v-4.4h-2c-3.4,0-6-2.6-6-6v-2.4c-2.4-0.8-4-3.2-4-5.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,24v9M24,33c-2.5,0-4.5,2-4.5,4.5s2,4.5,4.5,4.5,4.5-2,4.5-4.5-2-4.5-4.5-4.5ZM15,15c2.5,0,4.5-2,4.5-4.5s-2-4.5-4.5-4.5-4.5,2-4.5,4.5,2,4.5,4.5,4.5ZM15,15v4.5c0,2.5,2,4.5,4.5,4.5h9c2.5,0,4.5-2,4.5-4.5v-4.5M33,15c2.5,0,4.5-2,4.5-4.5s-2-4.5-4.5-4.5-4.5,2-4.5,4.5,2,4.5,4.5,4.5Z"/>';
    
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

module.exports = CodeFork;
