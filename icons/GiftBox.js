'use strict';

var React = require('react');

function GiftBox(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6,32c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,32c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s2,0.8,2,2v12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M30,42h-12" fill="none"/>   <path d="M30,6h-12" fill="none"/>   <g>     <path d="M16.4,31.6c0.4 0.4 1.2 0.4 1.6,0,0.4-0.4 1-1.8,2-3.4-1.8 0.8-3.2 1.6-3.4,2,0,0-0.4 0.4-0.4 0.8s0,0.6 0.4 0.8Z" fill="__FILL_COLOR__"/>     <path d="M31.6,16.4c-0.2-0.2-0.4-0.4-0.8-0.4s-0.6,0-0.8 0.4c-0.4 0.4-1 1.8-2,3.4 1.8-0.8,3.2-1.6,3.4-2,0.4-0.4 0.4-1,0-1.6Z" fill="__FILL_COLOR__"/>     <path d="M27.4,13.4c2-2,5.2-2,7.2,0,2,2,2,5.2,0,7.2-0.4 0.4-1 0.8-2,1.4h11.4v-13c0-2.8-2.2-5-5-5h-13v11.4c0.6-0.8 1-1.6 1.4-2Z" fill="__FILL_COLOR__"/>     <path d="M34.6,27.4c0.8 0.8 0.8,2,0,2.8-0.8 0.8-2,0.8-2.8,0-0.4-0.4-1.8-1-3.4-2,0.8 1.8 1.6,3.2,2,3.4 0.8 0.8 0.8,2,0,2.8-0.8 0.8-2,0.8-2.8,0-0.4-0.4-0.8-1-1.4-2v11.4h13c2.8,0,5-2.2,5-5v-13h-11.4c0.8 0.6 1.6 1,2,1.4Z" fill="__FILL_COLOR__"/>     <path d="M13.4,20.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0c0.4 0.4 1.8 1,3.4,2-0.8-1.8-1.6-3.2-2-3.4-0.8-0.8-0.8-2,0-2.8 0.8-0.8,2-0.8,2.8,0,0.4 0.4 0.8 1 1.4,2V4h-13c-2.8,0-5,2.2-5,5v13h11.4c-0.8-0.6-1.6-1-2-1.4Z" fill="__FILL_COLOR__"/>     <path d="M20.6,34.6c-1 1-2.2 1.4-3.6 1.4s-2.6-0.4-3.6-1.4c-1-1-1.4-2.2-1.4-3.6s0.6-2.6 1.4-3.6c0.4-0.4 1-0.8,2-1.4H4v13c0,2.8,2.2,5,5,5h13v-11.4c-0.6 0.8-1 1.6-1.4,2Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 9C6 7.34315 7.34315 6 9 6H24H39C40.6569 6 42 7.34315 42 9V24V39C42 40.6569 40.6569 42 39 42H24H9C7.34315 42 6 40.6569 6 39V24V9Z"/><path d="M4 24H44"/><path d="M24 44V4"/><path d="M6 30V18"/><path d="M42 30V18"/><path d="M30 42H18"/><path d="M30 6H18"/><path d="M24.0001 23.9999C24.0001 23.9999 31.8972 20.4542 33.0988 19.2526C34.3004 18.051 34.3004 16.1028 33.0988 14.9012C31.8972 13.6996 29.9489 13.6996 28.7473 14.9012C27.5457 16.1028 24.0001 23.9999 24.0001 23.9999ZM24.0001 23.9999C24.0001 23.9999 16.1027 20.4542 14.901 19.2526M24.0001 23.9999C24.0001 23.9999 20.4541 16.1028 19.2525 14.9012M24.0001 23.9999C24.0001 23.9999 31.897 27.5458 33.0986 28.7474M24.0001 23.9999C24.0001 23.9999 27.5455 31.8972 28.7472 33.0988M24.0001 23.9999C24.0001 23.9999 16.1028 27.5458 14.9012 28.7474C13.6996 29.949 13.6996 31.8972 14.9012 33.0988C16.1028 34.3004 18.0511 34.3004 19.2527 33.0988C20.4543 31.8972 24.0001 23.9999 24.0001 23.9999Z"/>';
    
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

module.exports = GiftBox;
