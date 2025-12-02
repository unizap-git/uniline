'use strict';

var React = require('react');

function FeelgoodOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,4H4c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h20.6l9.6,4.8c0.2,0,0.6 0.2 0.8 0.2s0.8,0,1-0.2c0.6-0.4 1-1 1-1.8v-3h7c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM36.4,24.4c0,0-4.6,4.6-12.4,4.6s-12.2-4.4-12.4-4.6c-0.8-0.8-0.8-2,0-2.8 0.8-0.8,2-0.8,2.8,0,0,0,3.6,3.4,9.6,3.4s9.4-3.2,9.6-3.4c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 6H4V36H25L35 41V36H44V6Z"/><path d="M13 23C13 23 17 27 24 27C31 27 35 23 35 23"/>';
    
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

module.exports = FeelgoodOne;
