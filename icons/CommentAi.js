'use strict';

var React = require('react');

function CommentAi(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38.4,4.6c0.2-0.8 1.2-0.8 1.6,0l0.4 1c0.8 1.8,2,3.2,3.8,4l1.2 0.6c0.6 0.4 0.6 1.4,0,1.6l-1.2 0.6c-1.6 0.8-3,2-3.8,3.8l-0.4 1c-0.4 0.6-1.2 0.6-1.6,0l-0.4-1c-0.8-1.8-2-3-3.8-3.8l-1.2-0.6c-0.6-0.4-0.6-1.4,0-1.6l1.2-0.6c1.8-0.8,3-2.2,3.8-4l0.4-1Z" fill="__FILL_COLOR__"/>   <path d="M39.2,23c-6.8,0-12.4-5.6-12.4-12.4s0.8-4.8,2-6.8H4c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h7v3c0,0.6 0.4 1.4 1 1.8 0.4,0,0.6,0,1,0s0.6,0,0.8,0l9.6-4.8h20.6c1.2,0,2-0.8,2-2v-15c-2,1.2-4.2,2-6.8,2ZM16,22.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3ZM26,22.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24,5.6H3.3v31.1h9.3v5.2l10.4-5.2h21.7v-10.1"/>   <path d="M13.6,19.6v3.1"/>   <path d="M24,19.6v3.1"/>   <path d="M36.7,6.2c.3-.7,1.3-.7,1.6,0l.4,1c.7,1.8,2.1,3.2,3.8,3.9l1.2.5c.7.3.7,1.3,0,1.6l-1.3.6c-1.7.7-3,2.1-3.7,3.8l-.4,1c-.3.7-1.3.7-1.6,0l-.4-1c-.7-1.7-2.1-3.1-3.7-3.8l-1.3-.6c-.7-.3-.7-1.3,0-1.6l1.2-.5c1.7-.8,3.1-2.2,3.8-3.9l.4-1Z"/>';
    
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

module.exports = CommentAi;
