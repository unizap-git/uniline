'use strict';

var React = require('react');

function Iwatch(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M36,10H10c-1.2,0-2,0.8-2,2v24c0,1.2 0.8,2,2,2h26c1.2,0,2-0.8,2-2V12c0-1.2-0.8-2-2-2ZM23,30c-3.4,0-6-2.6-6-6s2.6-6,6-6,6,2.6,6,6-2.6,6-6,6Z" fill="__FILL_COLOR__"/>   <path d="M15,12s0,0,0-0.2l1.6-7c0-0.4 0.6-0.8 1-0.8h10.8c0.4,0,1 0.4 1 0.8l1.6,7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M15,36s0,0,0,0.2l1.6,7c0,0.4 0.6 0.8 1 0.8h10.8c0.4,0,1-0.4 1-0.8l1.6-7" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M39,16v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M36 12.0002H10V36.0002H36V12.0002Z"/><path d="M27 24.0002C27 21.7911 25.2091 20.0002 23 20.0002C20.7909 20.0002 19 21.7911 19 24.0002C19 26.2094 20.7909 28.0002 23 28.0002C25.2091 28.0002 27 26.2094 27 24.0002Z"/><path d="M15 12.0002C15 11.9273 15.0083 11.8545 15.0246 11.7833L16.6321 4.78331C16.7372 4.32578 17.1565 4.00024 17.6409 4.00024H28.3837C28.8681 4.00024 29.2874 4.32578 29.3925 4.78331L31 11.7833"/><path d="M15 36.0002C15 36.0732 15.0083 36.1459 15.0246 36.2172L16.6321 43.2172C16.7372 43.6747 17.1565 44.0002 17.6409 44.0002H28.3837C28.8681 44.0002 29.2874 43.6747 29.3925 43.2172L31 36.2172"/><path d="M39 16.0002V20.0002"/>';
    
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

module.exports = Iwatch;
