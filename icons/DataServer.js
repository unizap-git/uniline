'use strict';

var React = require('react');

function DataServer(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M44,34H4c-1.2,0-2-0.8-2-2v9c0,2.8,2.2,5,5,5h34c2.8,0,5-2.2,5-5v-9c0,1.2-0.8,2-2,2ZM11,40h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM38,40h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M41,2H7c-2.8,0-5,2.2-5,5v25c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2V7c0-2.8-2.2-5-5-5Z" fill="__FILL_COLOR__"/>   </g>   <path d="M44,39c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M4,39c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 4H7C5.34315 4 4 5.34315 4 7V41C4 42.6569 5.34315 44 7 44H41C42.6569 44 44 42.6569 44 41V7C44 5.34315 42.6569 4 41 4Z"/><path d="M4 32H44"/><path d="M10 38H11"/><path d="M26 38H38"/><path d="M44 37V27"/><path d="M4 37V27"/>';
    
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

module.exports = DataServer;
