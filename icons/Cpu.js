'use strict';

var React = require('react');

function Cpu(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38,6H10c-2.2,0-4,1.8-4,4v28c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V10c0-2.2-1.8-4-4-4ZM32,30c0,1.2-0.8,2-2,2h-12c-1.2,0-2-0.8-2-2v-12c0-1.2 0.8-2,2-2h12c1.2,0,2,0.8,2,2v12Z" fill="__FILL_COLOR__"/>   <path d="M15,2v6V2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M15,2v6" fill="none"/>   <path d="M15,40v6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M15,40v6" fill="none"/>   <path d="M24,2v6V2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M24,2v6" fill="none"/>   <path d="M24,40v6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M24,40v6" fill="none"/>   <path d="M33,2v6V2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M33,2v6" fill="none"/>   <path d="M33,40v6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M33,40v6" fill="none"/>   <path d="M2,15h6H2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M2,15h6" fill="none"/>   <path d="M40,15h6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M40,15h6" fill="none"/>   <path d="M2,24h6H2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M2,24h6" fill="none"/>   <path d="M40,24h6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M40,24h6" fill="none"/>   <path d="M2,33h6H2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M2,33h6" fill="none"/>   <path d="M40,33h6-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M40,33h6" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M38 8H10C8.89543 8 8 8.89543 8 10V38C8 39.1046 8.89543 40 10 40H38C39.1046 40 40 39.1046 40 38V10C40 8.89543 39.1046 8 38 8Z"/><path d="M30 18H18V30H30V18Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.9092 2V8V2Z"/><path d="M14.9092 2V8"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.9092 40V46V40Z"/><path d="M14.9092 40V46"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24 2V8V2Z"/><path d="M24 2V8"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24 40V46V40Z"/><path d="M24 40V46"/><path fill-rule="evenodd" clip-rule="evenodd" d="M33.0908 2V8V2Z"/><path d="M33.0908 2V8"/><path fill-rule="evenodd" clip-rule="evenodd" d="M33.0908 40V46V40Z"/><path d="M33.0908 40V46"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2 14.9092H8H2Z"/><path d="M2 14.9092H8"/><path fill-rule="evenodd" clip-rule="evenodd" d="M40 14.9092H46H40Z"/><path d="M40 14.9092H46"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2 24H8H2Z"/><path d="M2 24H8"/><path fill-rule="evenodd" clip-rule="evenodd" d="M40 24H46H40Z"/><path d="M40 24H46"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2 33.0908H8H2Z"/><path d="M2 33.0908H8"/><path fill-rule="evenodd" clip-rule="evenodd" d="M40 33.0908H46H40Z"/><path d="M40 33.0908H46"/>';
    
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

module.exports = Cpu;
