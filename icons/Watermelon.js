'use strict';

var React = require('react');

function Watermelon(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43,12H3c-1.2,0-2,0.8-2,2,0,12.2,9.8,22,22,22s22-9.8,22-22-0.8-2-2-2ZM18,21.8l-2.2,2.2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l2.2-2.2c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8ZM25,26c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3ZM33,23.8c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-2.2-2.2c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.2,2.2c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M23 34C34.0457 34 43 25.0457 43 14H3C3 25.0457 11.9543 34 23 34Z"/><path d="M23 23V26"/><path d="M16.6358 20.3638L14.5145 22.4851"/><path d="M29.3643 20.3642L31.4856 22.4855"/>';
    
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

module.exports = Watermelon;
