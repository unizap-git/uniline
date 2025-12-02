'use strict';

var React = require('react');

function GiftBag(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<rect x="6" y="14" width="36" height="28" rx="3" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><path d="M6 32H42V39C42 40.6569 40.6569 42 39 42H9C7.34315 42 6 40.6569 6 39V32Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linejoin="round"/><circle cx="19" cy="9" r="5" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4"/><circle cx="28" cy="10" r="4" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-width="4"/><path d="M17 20L24 14L31 20" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="14" width="36" height="28" rx="3"/><path d="M6 32H42V39C42 40.6569 40.6569 42 39 42H9C7.34315 42 6 40.6569 6 39V32Z"/><circle cx="19" cy="9" r="5"/><circle cx="28" cy="10" r="4"/><path d="M17 20L24 14L31 20"/>';
    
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

module.exports = GiftBag;
