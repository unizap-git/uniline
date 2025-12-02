'use strict';

var React = require('react');

function Refrigerator(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M9,26c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M37,20v4" fill="none"/>   <g>     <path d="M35,2H11c-2.2,0-4,1.8-4,4v16c0-1.2 0.8-2,2-2h28c1.2,0,2,0.8,2,2V6c0-2.2-1.8-4-4-4ZM17,15c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4Z" fill="__FILL_COLOR__"/>     <path d="M37,24H9c-1.2,0-2-0.8-2-2v16c0,2.2 1.8,4,4,4h24c2.2,0,4-1.8,4-4v-16c0,1.2-0.8,2-2,2ZM17,33c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4Z" fill="__FILL_COLOR__"/>   </g>   <path d="M33,40v4" fill="none"/>   <path d="M13,40v4" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="9" y="4" width="28" height="36" rx="2"/><path d="M9 22H37"/><path d="M9 20L9 24"/><path d="M37 20L37 24"/><path d="M15 29L15 33"/><path d="M15 11L15 15"/><path d="M33 40V44"/><path d="M13 40V44"/>';
    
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

module.exports = Refrigerator;
