'use strict';

var React = require('react');

function BuildingFour(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M17,46H4c-1.2,0-2-0.8-2-2v-20c0-0.6 0.2-1.2 0.8-1.6l13-10c0.8-0.6,2.2-0.6,2.8 0.4 0.6 0.8 0.6,2.2-0.4,2.8l-12.2,9.4v17h11c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M44.6,22.2l-27-10c-0.6-0.2-1.2,0-1.8 0.2s-0.8 1-0.8 1.6v30c0,1.2 0.8,2,2,2h9c-1.2,0-2-0.8-2-2v-15c0-0.6 0.4-1.2 0.8-1.6 0.6-0.4 1.2-0.4 1.8-0.2l9,3c0.8 0.2 1.4 1 1.4 1.8v12c0,1.2-0.8,2-2,2h9c1.2,0,2-0.8,2-2v-20c0-0.8-0.6-1.6-1.4-1.8Z" fill="__FILL_COLOR__"/>     <path d="M33,44v-10.6l-5-1.6v12.2c0,1.2-0.8,2-2,2h9c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M44,46h-27c-1.2,0-2-0.8-2-2s0.8-2,2-2h27c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M17 14L44 24V44H17L17 14Z"/><path d="M17 14L4 24L4 44H17"/><path d="M35 44V32L26 29L26 44"/><path d="M44 44H17"/>';
    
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

module.exports = BuildingFour;
