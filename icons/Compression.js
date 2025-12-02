'use strict';

var React = require('react');

function Compression(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M4,15c1.6,2,2,6,2,9s-0.4,7-2,9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M38,24c0-4.6 1.8-11.2,3-14.6 0.4-1.2,0-2.6-0.6-3.6-0.8-1-2-1.6-3.2-1.6H10.8c-1.2,0-2.4 0.6-3.2 1.6-0.8 1-1,2.4-0.6,3.6 1.2,3.4,3,10,3,14.6s-1.8,11.2-3,14.6c-0.4 1.2,0,2.6 0.6,3.6 0.8 1,2,1.6,3.2 1.6h26.2c1.2,0,2.4-0.6,3.2-1.6 0.8-1 1-2.4 0.6-3.6-1.2-3.4-3-10-3-14.6ZM22,34h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM30,26h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM30,17.6h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,15c-1.6,2-2,6-2,9s0.4,6,2,9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8.91962 8.7141C8.49508 7.38938 9.47567 6 10.8668 6H37.1332C38.5243 6 39.5049 7.38938 39.0804 8.7141C37.8993 12.3995 36 19.0894 36 24C36 28.9106 37.8993 35.6005 39.0804 39.2859C39.5049 40.6106 38.5243 42 37.1332 42H10.8668C9.47567 42 8.49508 40.6106 8.91962 39.2859C10.1007 35.6005 12 28.9106 12 24C12 19.0894 10.1007 12.3995 8.91962 8.7141Z"/><path d="M4 15C5.5 17 5.99988 21 5.99988 24C5.99988 27 5.5 31 4 33"/><path d="M18 15.5H30"/><path d="M18 24H30"/><path d="M18 32H22"/><path d="M44 15C42.5 17 42.0001 21 42.0001 24C42.0001 27 42.5 30 44 33"/>';
    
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

module.exports = Compression;
