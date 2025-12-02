'use strict';

var React = require('react');

function Table(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38,2H10c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V6c0-2.2-1.8-4-4-4ZM34,22c1.2,0,2,0.8,2,2s-0.8,2-2,2h-14v4h14c1.2,0,2,0.8,2,2s-0.8,2-2,2h-14v2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-4h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-4h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2h-14v4h14Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="8" y="4" width="32" height="40" rx="2"/><path d="M14 16H34"/><path d="M14 24H34"/><path d="M14 32H34"/><path d="M18 12V36"/>';
    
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

module.exports = Table;
