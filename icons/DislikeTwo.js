'use strict';

var React = require('react');

function DislikeTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,6c-3.4,0-6.6 1.4-9,3.6-2.4-2.2-5.6-3.6-9-3.6-7.2,0-13,5.8-13,13,0,12,13.8,22.6,21.4,25.2 0.2,0,0.4,0,0.6,0s0.4,0,0.6,0c7.6-2.6,21.4-13.2,21.4-25.2s-5.8-13-13-13ZM29.4,26.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-2.6-2.6-2.6,2.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l2.6-2.6-2.6-2.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.6,2.6,2.6-2.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-2.6,2.6,2.6,2.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 8C8.92487 8 4 12.9249 4 19C4 30 17 40 24 42.3262C31 40 44 30 44 19C44 12.9249 39.0751 8 33 8C29.2797 8 25.9907 9.8469 24 12.6738C22.0093 9.8469 18.7203 8 15 8Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M28 20L20 28L28 20Z"/><path d="M28 20L20 28"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20 20.0001L28 28L20 20.0001Z"/><path d="M20 20.0001L28 28"/>';
    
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

module.exports = DislikeTwo;
