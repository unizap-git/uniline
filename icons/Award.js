'use strict';

var React = require('react');

function Award(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M22,18c0-1.2 0.8-2,2-2s2,0.8,2,2-0.8,2-2,2-2-0.8-2-2Z" fill="__FILL_COLOR__"/>   <path d="M19.8,6.2c1.8-2.4,5.2-2.8,7.6-0.8 0.4 0.2 0.6 0.6 0.8 0.8 0.2 0.4 0.8 0.6 1.2 0.6,3-0.4,5.6 1.8,6,4.6,0,0.4,0,0.8,0,1.2,0,0.4,0,1 0.6 1.2,2.4 1.8,2.8,5.2 0.8,7.6-0.2 0.4-0.6 0.6-0.8 0.8-0.4 0.2-0.6 0.8-0.6 1.2 0.4,3-1.8,5.6-4.6,6-0.4,0-0.8,0-1.2,0-0.4,0-1,0-1.2 0.6-1.8,2.4-5.2,2.8-7.6 0.8-0.4-0.2-0.6-0.6-0.8-0.8-0.2-0.4-0.8-0.6-1.2-0.6-3 0.4-5.6-1.8-6-4.6,0-0.4,0-0.8,0-1.2,0-0.4,0-1-0.6-1.2-2.4-1.8-2.8-5.2-0.8-7.6 0.2-0.4 0.6-0.6 0.8-0.8 0.4-0.2 0.6-0.8 0.6-1.2-0.4-3 1.8-5.6,4.8-6,0.4,0,0.8,0,1.2,0,0.4,0,1,0,1.2-0.6ZM24,12c-3.4,0-6,2.6-6,6s2.6,6,6,6,6-2.6,6-6-2.6-6-6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M10.8,30.2l-2.6,7.8c-0.4 1 0.2,2.2 1.2,2.6 0.4,0,0.8,0,1.2,0l4-1.2,2.2,3.4c0.6 1 1.8 1.2,2.8 0.6 0.4-0.2 0.6-0.6 0.8-1l2.2-6.4c-1.8-0.2-3.6-1.2-5-2.4-2.6,0-5.2-1.2-6.8-3.4h0ZM25.4,35.8l2.2,6.4c0.4 1 1.6 1.6,2.6 1.2 0.4,0,0.8-0.4 1-0.8l2.2-3.4,4,1.2c1 0.4,2.2-0.2,2.6-1.2,0-0.4,0-0.8,0-1.2l-2.6-7.8c-1.8,2-4.2,3.2-6.8,3.2-1.4 1.4-3.2,2.2-5,2.4h0Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.1,26l-4.4,13.1,5.5-1.8,3.2,4.8,3.7-10.6M33.8,26l4.4,13.1-5.5-1.8-3.2,4.8-3.7-10.6M18.2,8.4c1.2.1,2.4-.3,3.1-1.3,1.2-1.5,3.3-1.7,4.8-.6.2.2.4.4.6.6.7.9,1.9,1.4,3.1,1.3,1.9-.2,3.6,1.1,3.8,3,0,.3,0,.5,0,.8-.1,1.2.3,2.4,1.3,3.1,1.5,1.2,1.7,3.3.6,4.8-.2.2-.4.4-.6.6-.9.7-1.4,1.9-1.3,3.1.2,1.9-1.1,3.6-3,3.8-.3,0-.5,0-.8,0-1.2-.1-2.4.3-3.1,1.3-1.2,1.5-3.3,1.7-4.8.6-.2-.2-.4-.4-.6-.6-.7-.9-1.9-1.4-3.1-1.3-1.9.2-3.6-1.1-3.8-3,0-.3,0-.5,0-.8.1-1.2-.3-2.4-1.3-3.1-1.5-1.2-1.7-3.3-.6-4.8.2-.2.4-.4.6-.6.9-.7,1.4-1.9,1.3-3.1-.2-1.9,1.1-3.6,3-3.8.3,0,.5,0,.8,0ZM28.1,18c0,2.3-1.8,4.1-4.1,4.1s-4.1-1.8-4.1-4.1,1.8-4.1,4.1-4.1,4.1,1.8,4.1,4.1Z"/>';
    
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

module.exports = Award;
