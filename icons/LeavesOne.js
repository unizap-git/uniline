'use strict';

var React = require('react');

function LeavesOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M22,36V4c0-0.6 0.2-1 0.6-1.4,0,0,0,0,0,0-1.4 1.4-13.6,14-13.6,21.2s6.8,14.2,15,14.2c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M25.4,2.6s0,0,0,0c0.4 0.4 0.6 0.8 0.6 1.4v32c0,1.2-0.8,2-2,2,8.2,0,15-6.4,15-14.2S26.8,4,25.4,2.6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M24,46c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M24,38c-8.2,0-15-6.4-15-14.2h4c0,5.6,5,10.2,11,10.2s11-4.6,11-10.2h4c0,7.8-6.8,14.2-15,14.2Z" fill="__FILL_COLOR__"/>   <path d="M39,23.8h-4c0-3.8-6.2-11.8-11-17-4.8,5-11,13.2-11,17h-4c0-7.4,12.2-19.8,13.6-21.2 0.8-0.8,2-0.8,2.8,0,1.4 1.4,13.6,14,13.6,21.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M37 23.8788C37 30.5731 31.1797 36 24 36C16.8203 36 11 30.5731 11 23.8788C11 17.1844 24 4 24 4C24 4 37 17.1844 37 23.8788Z"/><path d="M24 4V36"/><path d="M24 36V44"/><path d="M37 23.8789C37 30.5733 31.1797 36.0001 24 36.0001C16.8203 36.0001 11 30.5733 11 23.8789"/><path d="M37 23.8788C37 17.1844 24 4 24 4C24 4 11 17.1844 11 23.8788"/>';
    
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

module.exports = LeavesOne;
