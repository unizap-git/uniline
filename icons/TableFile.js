'use strict';

var React = require('react');

function TableFile(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M28.4,42v-10h-9v10c0,1.2-0.8,2-2,2h13c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M15.6,42v-10H4c-1.2,0-2-0.8-2-2v10c0,2.2 1.8,4,4,4h11.6c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M4,28h11.6v-8H4c-1.2,0-2-0.8-2-2v12c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M44,32h-11.6v10c0,1.2-0.8,2-2,2h11.6c2.2,0,4-1.8,4-4v-10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <rect x="19.6" y="20" width="9" height="8" fill="__FILL_COLOR__"/>     <path d="M42,4H6c-2.2,0-4,1.8-4,4v10c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2v-10c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M44,20h-11.6v8h11.6c1.2,0,2,0.8,2,2v-12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M42,44H6c-2.2,0-4-1.8-4-4V8c0-1.2 0.8-2,2-2s2,0.8,2,2v32h36V8c0-1.2 0.8-2,2-2s2,0.8,2,2v32c0,2.2-1.8,4-4,4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 6H6C4.89543 6 4 6.89543 4 8V40C4 41.1046 4.89543 42 6 42H42C43.1046 42 44 41.1046 44 40V8C44 6.89543 43.1046 6 42 6Z"/><path d="M4 18H44"/><path d="M17.5 18V42"/><path d="M30.5 18V42"/><path d="M4 30H44"/><path d="M44 8V40C44 41.1046 43.1046 42 42 42H6C4.89543 42 4 41.1046 4 40V8"/>';
    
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

module.exports = TableFile;
