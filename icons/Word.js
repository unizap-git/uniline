'use strict';

var React = require('react');

function Word(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM36,16.4l-4,16c-0.2 0.8-1 1.4-1.8 1.6,0,0,0,0,0,0-0.8,0-1.4-0.4-1.8-1.2l-4.2-9-4.2,9c-0.4 0.8-1.2 1.2-2,1.2-0.8,0-1.6-0.6-1.8-1.6l-4-16c-0.2-1 0.4-2.2 1.4-2.4 1-0.2,2.2 0.4,2.4 1.4l2.6,10.4,3.6-7.8c0.4-0.8 1-1.2 1.8-1.2s1.4 0.4 1.8 1.2l3.6,7.8,2.6-10.4c0.2-1 1.4-1.8,2.4-1.4 1 0.2 1.8 1.4 1.4,2.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M14 16L18 32L24 19L30 32L34 16"/>';
    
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

module.exports = Word;
