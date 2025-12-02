'use strict';

var React = require('react');

function ZoomInternal(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M44,2h-28c1.2,0,2,0.8,2,2v12c0,1.2-0.8,2-2,2H4c-1.2,0-2-0.8-2-2v28c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V4c0-1.2-0.8-2-2-2ZM38,36c0,0.2,0,0.6,0,0.8-0.2 0.4-0.6 0.8-1 1-0.2,0-0.6,0-0.8,0h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h7.2l-8.6-8.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l8.6,8.6v-7.2c0-1.2 0.8-2,2-2s2,0.8,2,2v12Z" fill="__FILL_COLOR__"/>     <path d="M4,14h10V4c0-1.2 0.8-2,2-2H4c-1.2,0-2,0.8-2,2v12c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M4,28c-1.2,0-2-0.8-2-2V6c0-1.2 0.8-2,2-2s2,0.8,2,2v20c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M27,6H7c-1.2,0-2-0.8-2-2s0.8-2,2-2h20c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 4H4V44H44V4Z"/><path d="M16 4V16H4"/><path d="M36 24V36H24"/><path d="M36 36L24 24"/><path d="M4 6V26"/><path d="M7 4H27"/>';
    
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

module.exports = ZoomInternal;
