'use strict';

var React = require('react');

function RoadCone(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M11,44h-5c-1.2,0-2-0.8-2-2s0.8-2,2-2h3.4L19,5.4c0.2-0.8 1-1.4,2-1.4h6c0.8,0,1.6 0.6,2,1.4l9.6,34.6h3.4c1.2,0,2,0.8,2,2s-0.8,2-2,2H11ZM13.6,40h20.8L25.4,8h-3l-8.8,32Z" fill="__FILL_COLOR__"/>   <g>     <path d="M34,31l-1.4-5.2c0,0-0.4,0-0.6,0h-16c0,0-0.4,0-0.6,0l-1.4,5.2h19.8Z" fill="__FILL_COLOR__"/>     <path d="M31.4,22l-1.4-5.2c0,0-0.4,0-0.6,0h-11c0,0-0.4,0-0.6,0l-1.4,5.2h14.8Z" fill="__FILL_COLOR__"/>     <polygon points="29 13 28.2 10.4 27 6 21 6 19.8 10.4 19 13 29 13" fill="__FILL_COLOR__"/>     <path d="M35.6,36.6l-0.4-1.8c0,0-0.4,0-0.6,0H13.6c0,0-0.4,0-0.6,0l-0.8,2.6-1.2,4.4h26l-1.6-5.4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M35.4,38.6c-0.8,0-1.6-0.6-2-1.4l-7.2-26c-0.2-1 0.4-2.2 1.4-2.4 1-0.2,2.2 0.4,2.4 1.4l7.2,26c0.2 1-0.4,2.2-1.4,2.4,0,0-0.4,0-0.6,0Z" fill="__FILL_COLOR__"/>   <path d="M12.2,39.6c0,0-0.4,0-0.6,0-1-0.2-1.6-1.4-1.4-2.4l7.6-27c0.2-1 1.4-1.6,2.4-1.4 1 0.2 1.6 1.4 1.4,2.4l-7.6,27c-0.2 0.8-1 1.4-2,1.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M27 6H21L19.75 10.5L18.5 15L16 24L13.5 33L12.25 37.5L11 42H37L35.5 36.6L32 24L29.5 15L28.25 10.5L27 6Z"/><path d="M37 42L35.5 36.6L32 24L29.5 15L28.25 10.5L27 6H21L19.75 10.5L18.5 15L16 24L13.5 33L12.25 37.5L11 42M37 42H11H37ZM37 42H6H11H37ZM37 42H42H37Z"/><path d="M13.5 33H34.5"/><path d="M32 24H16"/><path d="M29.5 15H18.5"/><path d="M28.25 10.5L35.5 36.6"/><path d="M12.25 37.5L19.75 10.5"/>';
    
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

module.exports = RoadCone;
