'use strict';

var React = require('react');

function Scissors(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<circle cx="16" cy="32" r="2" fill="__FILL_COLOR__"/>   <circle cx="16" cy="16" r="2" fill="__FILL_COLOR__"/>   <path d="M40,3H8c-2.8,0-5,2.2-5,5v32c0,2.8,2.2,5,5,5h32c2.8,0,5-2.2,5-5V8c0-2.8-2.2-5-5-5ZM37.2,32.4c1 0.6 1.2 1.8 0.6,2.8-0.4 0.6-1 0.8-1.6 0.8s-0.8,0-1.2-0.4l-12.8-8.6c0,0.6-0.4 1.4-0.8,2,0.4 0.8 0.8 1.8 0.8,2.8,0,3.4-2.6,6-6,6s-6-2.6-6-6,2.6-6,6-6,1.4,0,2,0.4c0.6-1.6 0.6-3.2,0-4.8-0.6 0.2-1.4 0.4-2,0.4-3.4,0-6-2.6-6-6s2.6-6,6-6,6,2.6,6,6-0.2,2-0.8,2.8c0.4 0.6 0.6 1.4 0.8,2l12.8-8.6c1-0.6,2.2-0.4,2.8 0.6 0.6 1 0.4,2.2-0.6,2.8l-12.6,8.4,12.6,8.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="5" width="38" height="38" rx="3"/><path d="M19 19C21 22 21 26 19 29"/><path d="M36 14L21 24L36 34"/><circle cx="16" cy="16" r="4"/><circle cx="16" cy="32" r="4"/>';
    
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

module.exports = Scissors;
