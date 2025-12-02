'use strict';

var React = require('react');

function DeleteKey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,8h-22.2c-1,0-2,0.4-2.8 1L2.6,22.6c-0.4 0.4-0.6 1-0.6 1.4s0.2 1 0.6 1.4l14.4,13.4c0.8 0.6 1.8 1,2.8 1h22.2c2.2,0,4-1.8,4-4V12c0-2.2-1.8-4-4-4ZM37.4,27.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-3.6-3.6-3.6,3.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l3.6-3.6-3.6-3.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l3.6,3.6,3.6-3.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-3.6,3.6,3.6,3.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18.4237 10.5379C18.794 10.1922 19.2817 10 19.7883 10H42C43.1046 10 44 10.8954 44 12V36C44 37.1046 43.1046 38 42 38H19.7883C19.2817 38 18.794 37.8078 18.4237 37.4621L4 24L18.4237 10.5379Z"/><path d="M36 19L26 29"/><path d="M26 19L36 29"/>';
    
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

module.exports = DeleteKey;
