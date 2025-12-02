'use strict';

var React = require('react');

function Sim(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.4,9.8l-7.2-7.2c-0.4-0.4-0.8-0.6-1.4-0.6H8c-1.2,0-2,0.8-2,2v40c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2V11.2c0-0.6-0.2-1-0.6-1.4ZM25,12c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6ZM19,12c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6ZM13,12c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6ZM35,36c0,1.2-0.8,2-2,2H15c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2h18c1.2,0,2,0.8,2,2v10Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 4H32.8889L40 11.2727V44H8V4Z"/><path d="M33 26H15V36H33V26Z"/><path d="M15 12V18"/><path d="M21 12V18"/><path d="M27 12V18"/>';
    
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

module.exports = Sim;
