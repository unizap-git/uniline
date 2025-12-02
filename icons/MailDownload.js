'use strict';

var React = require('react');

function MailDownload(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M10,18h-6v24h40v-24h-6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M10,22.4l14,10.4,14-10.4M10,22.4V6h28v16.4M10,22.4l-6-4.4M38,22.4l6-4.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M10,6v16.4l14,10.4,14-10.4V6H10ZM30.4,20.4l-5,5c0,0-0.4 0.4-0.6 0.4-0.2,0-0.4,0-0.8,0h0c-0.2,0-0.6,0-0.8,0-0.2,0-0.4-0.2-0.6-0.4l-5-5c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l1.6 1.6v-6.2c0-1.2 0.8-2,2-2s2,0.8,2,2v6.2l1.6-1.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 18H4V42H44V18H38"/><path d="M38 6H10V22.5L24 33L38 22.5V6Z"/><path d="M10 22.5L24 33L38 22.5M10 22.5V6H38V22.5M10 22.5L4 18M38 22.5L44 18"/><path d="M19 19L24 24M24 24L29 19M24 24V13"/>';
    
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

module.exports = MailDownload;
