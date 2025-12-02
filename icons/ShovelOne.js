'use strict';

var React = require('react');

function ShovelOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38.6,2.6c-0.4-0.4-1-0.6-1.6-0.6H11c-0.6,0-1.2 0.2-1.6 0.6s-0.6 1-0.4 1.6l2.8,20c0,1 1 1.8,2,1.8h20.4c1,0,1.8-0.8,2-1.8l2.8-20c0-0.6,0-1.2-0.4-1.6ZM23,17c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6ZM29,17c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6Z" fill="__FILL_COLOR__"/>   <path d="M24,24v20" fill="none" stroke-miterlimit="2"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M11 4H37L34.1667 24H13.8333L11 4Z"/><path d="M21 11L21 17"/><path d="M27 11L27 17"/><path d="M24 24V44"/>';
    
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

module.exports = ShovelOne;
