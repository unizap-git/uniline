'use strict';

var React = require('react');

function CodeMerge(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M10,12c0-3.4,2.6-6,6-6,3.4,0,6,2.6,6,6,0,2.6-1.6,4.8-4,5.6v0.4c0,4.4,3.6,8,8,8h0.4c1.2-3.2,4.6-4.8,7.6-3.6,3.2 1.2,4.8,4.6,3.6,7.6s-4.6,4.8-7.6,3.6c-1.8-0.6-3-2-3.6-3.6h-0.4c-3,0-5.8-1-8-3v3.4c3.2 1.2,4.8,4.6,3.6,7.6-1.2,3.2-4.6,4.8-7.6,3.6-3.2-1.2-4.8-4.6-3.6-7.6 0.6-1.8,2-3,3.6-3.6v-12.6c-2.4-0.8-4-3.2-4-5.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15,15v18M15,15c2.5,0,4.5-2,4.5-4.5s-2-4.5-4.5-4.5-4.5,2-4.5,4.5,2,4.5,4.5,4.5ZM15,33c-2.5,0-4.5,2-4.5,4.5s2,4.5,4.5,4.5,4.5-2,4.5-4.5-2-4.5-4.5-4.5ZM28.5,28.5c0-2.5,2-4.5,4.5-4.5s4.5,2,4.5,4.5-2,4.5-4.5,4.5-4.5-2-4.5-4.5ZM28.5,28.5h-2.2c-6.2,0-11.2-5-11.2-11.2v-1.1"/>';
    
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

module.exports = CodeMerge;
