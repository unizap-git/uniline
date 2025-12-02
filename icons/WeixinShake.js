'use strict';

var React = require('react');

function WeixinShake(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M43.4,17.6l-13-13c-0.8-0.8-2-0.8-2.8,0L4.6,27.6c-0.8 0.8-0.8,2,0,2.8l13,13c0.4 0.4 1 0.6 1.4 0.6s1,0,1.4-0.6l23-23c0.8-0.8 0.8-2,0-2.8ZM20.4,33.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-3-3c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l3,3c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M30,42l12-12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,18l12-12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 19L29 6L6 29L19 42L42 19Z"/><path d="M16 29L19 32"/><path d="M30 42L42 30"/><path d="M6 18L18 6"/>';
    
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

module.exports = WeixinShake;
