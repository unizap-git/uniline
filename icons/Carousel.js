'use strict';

var React = require('react');

function Carousel(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M4,27h6v-8h-6c-1.2,0-2-0.8-2-2v12c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M44,19h-6v8h6c1.2,0,2,0.8,2,2v-12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,7H6c-2.2,0-4,1.8-4,4v6c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v12c0,1.2-0.8,2-2,2H4c-1.2,0-2-0.8-2-2v6c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4v-6c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v-6c0-2.2-1.8-4-4-4ZM30,29c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v12Z" fill="__FILL_COLOR__"/>   </g>   <path d="M4,35c-1.2,0-2-0.8-2-2V13c0-1.2 0.8-2,2-2s2,0.8,2,2v20c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M44,35c-1.2,0-2-0.8-2-2V13c0-1.2 0.8-2,2-2s2,0.8,2,2v20c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 11C4 9.89543 4.89543 9 6 9H42C43.1046 9 44 9.89543 44 11V35C44 36.1046 43.1046 37 42 37H6C4.89543 37 4 36.1046 4 35V11Z"/><path d="M28 17H20V29H28V17Z"/><path d="M44 17H36V29H44"/><path d="M4 17H12V29H4"/><path d="M4 13V33"/><path d="M44 13V33"/>';
    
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

module.exports = Carousel;
