'use strict';

var React = require('react');

function Camera(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,10h-6.8l-2.4-4.8c-0.4-0.6-1-1.2-1.8-1.2h-12c-0.8,0-1.4 0.4-1.8 1.2l-2.4,4.8h-6.8c-2.8,0-5,2.2-5,5v24c0,2.8,2.2,5,5,5h34c2.8,0,5-2.2,5-5V15c0-2.8-2.2-5-5-5ZM24,37c-5.6,0-10-4.4-10-10s4.4-10,10-10,10,4.4,10,10-4.4,10-10,10Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 12L18 6H30L33 12H15Z"/><rect x="4" y="12" width="40" height="30" rx="3"/><path d="M24 35C28.4183 35 32 31.4183 32 27C32 22.5817 28.4183 19 24 19C19.5817 19 16 22.5817 16 27C16 31.4183 19.5817 35 24 35Z"/>';
    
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

module.exports = Camera;
