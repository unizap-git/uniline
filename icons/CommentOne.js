'use strict';

var React = require('react');

function CommentOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,4H4c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h7v3c0,0.6 0.4 1.4 1 1.8 0.4,0,0.6 0.2 1 0.2s0.6,0,0.8-0.2l9.6-4.8h20.6c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM34,23H14c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 6H4V36H13V41L23 36H44V6Z"/><path d="M14 21H34"/>';
    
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

module.exports = CommentOne;
