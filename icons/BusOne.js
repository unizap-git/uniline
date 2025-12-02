'use strict';

var React = require('react');

function BusOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M14,39v4" fill="none"/>   <path d="M34,39v4" fill="none"/>   <path d="M8,27c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M40,27c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M40,25H8c-1.2,0-2-0.8-2-2v13c0,2.8,2.2,5,5,5h26c2.8,0,5-2.2,5-5v-13c0,1.2-0.8,2-2,2ZM14,35c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM34,35c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M37,3H11c-2.8,0-5,2.2-5,5v15c0-1.2 0.8-2,2-2h32c1.2,0,2,0.8,2,2v-15c0-2.8-2.2-5-5-5ZM30,15h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="8" y="5" width="32" height="34" rx="3"/><path d="M14 39L14 43"/><path d="M34 39L34 43"/><circle cx="34" cy="33" r="2"/><circle cx="14" cy="33" r="2"/><path d="M8 23H40"/><path d="M8 21L8 25"/><path d="M40 21L40 25"/><path d="M18 13H30"/>';
    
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

module.exports = BusOne;
