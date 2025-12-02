'use strict';

var React = require('react');

function DigitalWatches(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M29,35v7c0,1.2-0.8,2-2,2h-6c-1.2,0-2-0.8-2-2v-7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,13v-7c0-1.2 0.8-2,2-2h6c1.2,0,2,0.8,2,2v7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M35,21h2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,11h-16c-2.8,0-5,2.2-5,5v16c0,2.8,2.2,5,5,5h16c2.8,0,5-2.2,5-5v-16c0-2.8-2.2-5-5-5ZM21,26h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM29,26h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="13" y="13" width="22" height="22" rx="3"/><path d="M29 35V42C29 43.1046 28.1046 44 27 44H21C19.8954 44 19 43.1046 19 42V35"/><path d="M19 13V6C19 4.89543 19.8954 4 21 4H27C28.1046 4 29 4.89543 29 6V13"/><path d="M35 21H37"/><path d="M19 24H21"/><path d="M27 24H29"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = DigitalWatches;
