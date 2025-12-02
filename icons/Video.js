'use strict';

var React = require('react');

function Video(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,22c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M9,8h6" fill="none"/>   <path d="M9,40h6" fill="none"/>   <path d="M33,8h6" fill="none"/>   <path d="M33,40h6" fill="none"/>   <path d="M4,34c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,34c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,22c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M34,40V8c0-1.2 0.8-2,2-2H12c1.2,0,2,0.8,2,2v32c0,1.2-0.8,2-2,2h24c-1.2,0-2-0.8-2-2ZM30,25.6l-8,5c-0.4 0.2-0.6 0.4-1 0.4s-0.6,0-1-0.2c-0.6-0.4-1-1-1-1.8v-10c0-0.8 0.4-1.4 1-1.8 0.6-0.4 1.4-0.4,2,0l8,5c0.6 0.4 1 1 1 1.6s-0.4 1.4-1 1.6Z" fill="__FILL_COLOR__"/>     <path d="M10,40v-8h-6c-1.2,0-2-0.8-2-2v8c0,2.2 1.8,4,4,4h6c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M4,28h6v-8h-6c-1.2,0-2-0.8-2-2v12c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M44,32h-6v8c0,1.2-0.8,2-2,2h6c2.2,0,4-1.8,4-4v-8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,6h-6c1.2,0,2,0.8,2,2v8h6c1.2,0,2,0.8,2,2v-8c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M44,20h-6v8h6c1.2,0,2,0.8,2,2v-12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M4,16h6v-8c0-1.2 0.8-2,2-2h-6c-2.2,0-4,1.8-4,4v8c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 10C4 8.89543 4.89543 8 6 8H42C43.1046 8 44 8.89543 44 10V38C44 39.1046 43.1046 40 42 40H6C4.89543 40 4 39.1046 4 38V10Z"/><path d="M36 8V40"/><path d="M12 8V40"/><path d="M38 18H44"/><path d="M38 30H44"/><path d="M4 18H10"/><path d="M4 16V20"/><path d="M9 8H15"/><path d="M9 40H15"/><path d="M33 8H39"/><path d="M33 40H39"/><path d="M4 30H10"/><path d="M4 28V32"/><path d="M44 28V32"/><path d="M44 16V20"/><path d="M21 19L29 24L21 29V19Z"/>';
    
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

module.exports = Video;
