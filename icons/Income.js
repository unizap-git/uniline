'use strict';

var React = require('react');

function Income(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M15.5,17h6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>   <path d="M21.5,13V5c0-.8-.7-1.5-1.5-1.5H4c-.8,0-1.5.7-1.5,1.5v14c0,.8.7,1.5,1.5,1.5h10.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>   <path d="M18,19.5l-2.5-2.5,2.5-2.5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>   <path d="M13,7.4h-6.2M13,10.5h-6.2M10,16.6l-3.1-3.1h1.5c1.7,0,3.1-1.4,3.1-3.1s-1.4-3.1-3.1-3.1" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M31.4,34.6h12.7"/>   <path d="M44.2,26.1V9.1c0-1.8-1.4-3.2-3.2-3.2H7c-1.8,0-3.2,1.4-3.2,3.2v29.7c0,1.8,1.4,3.2,3.2,3.2h21.7"/>   <path d="M36.7,39.9l-5.3-5.3,5.3-5.3"/>   <path d="M26.8,14.5h-12.9M26.8,20.9h-12.9M20.3,33.6l-6.4-6.4h3.1c3.5,0,6.4-2.9,6.4-6.4s-2.9-6.4-6.4-6.4"/>';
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

module.exports = Income;
