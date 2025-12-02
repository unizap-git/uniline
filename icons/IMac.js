'use strict';

var React = require('react');

function IMac(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M44,28v8H4v-8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M44,4H4c-1.2,0-2,0.8-2,2v22c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM14,21c0,0.6-0.4 1-1 1h-2.2c-0.6,0-1-0.4-1-1v-2.2c0-0.6 0.4-1 1-1h2.2c0.6,0,1 0.4 1 1v2.2ZM14,15c0,0.6-0.4 1-1 1h-2.2c-0.6,0-1-0.4-1-1v-2.2c0-0.6 0.4-1 1-1h2.2c0.6,0,1 0.4 1 1v2.2ZM22,21c0,0.6-0.4 1-1 1h-2.2c-0.6,0-1-0.4-1-1v-2.2c0-0.6 0.4-1 1-1h2.2c0.6,0,1 0.4 1 1v2.2ZM22,15c0,0.6-0.4 1-1 1h-2.2c-0.6,0-1-0.4-1-1v-2.2c0-0.6 0.4-1 1-1h2.2c0.6,0,1 0.4 1 1v2.2ZM30,21c0,0.6-0.4 1-1 1h-2.2c-0.6,0-1-0.4-1-1v-2.2c0-0.6 0.4-1 1-1h2.2c0.6,0,1 0.4 1 1v2.2ZM30,15c0,0.6-0.4 1-1 1h-2.2c-0.6,0-1-0.4-1-1v-2.2c0-0.6 0.4-1 1-1h2.2c0.6,0,1 0.4 1 1v2.2ZM38,15c0,0.6-0.4 1-1 1h-2.2c-0.6,0-1-0.4-1-1v-2.2c0-0.6 0.4-1 1-1h2.2c0.6,0,1 0.4 1 1v2.2Z" fill="__FILL_COLOR__"/>   <path d="M20.8,36l-4.8,6h16l-4.8-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 6H44V28H4V6Z"/><path d="M44 28V36H4V28"/><path d="M13.0909 18H10.9091C10.407 18 10 18.407 10 18.9091V21.0909C10 21.593 10.407 22 10.9091 22H13.0909C13.593 22 14 21.593 14 21.0909V18.9091C14 18.407 13.593 18 13.0909 18Z"/><path d="M13.0909 12H10.9091C10.407 12 10 12.407 10 12.9091V15.0909C10 15.593 10.407 16 10.9091 16H13.0909C13.593 16 14 15.593 14 15.0909V12.9091C14 12.407 13.593 12 13.0909 12Z"/><path d="M21.0909 18H18.9091C18.407 18 18 18.407 18 18.9091V21.0909C18 21.593 18.407 22 18.9091 22H21.0909C21.593 22 22 21.593 22 21.0909V18.9091C22 18.407 21.593 18 21.0909 18Z"/><path d="M21.0909 12H18.9091C18.407 12 18 12.407 18 12.9091V15.0909C18 15.593 18.407 16 18.9091 16H21.0909C21.593 16 22 15.593 22 15.0909V12.9091C22 12.407 21.593 12 21.0909 12Z"/><path d="M29.0909 18H26.9091C26.407 18 26 18.407 26 18.9091V21.0909C26 21.593 26.407 22 26.9091 22H29.0909C29.593 22 30 21.593 30 21.0909V18.9091C30 18.407 29.593 18 29.0909 18Z"/><path d="M29.0909 12H26.9091C26.407 12 26 12.407 26 12.9091V15.0909C26 15.593 26.407 16 26.9091 16H29.0909C29.593 16 30 15.593 30 15.0909V12.9091C30 12.407 29.593 12 29.0909 12Z"/><path d="M37.0909 12H34.9091C34.407 12 34 12.407 34 12.9091V15.0909C34 15.593 34.407 16 34.9091 16H37.0909C37.593 16 38 15.593 38 15.0909V12.9091C38 12.407 37.593 12 37.0909 12Z"/><path d="M20.8462 36L16 42H32L27.1538 36"/>';
    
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

module.exports = IMac;
