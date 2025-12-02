'use strict';

var React = require('react');

function NewspaperFolding(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M22,44l-1-8" fill="none"/>   <path d="M42,10h-16c-0.6,0-1.2 0.2-1.4 0.6-0.4 0.4-0.6 1-0.4 1.6l2.8,23.2-6.4,7.4c-0.6 0.6-0.6 1.4-0.4,2.2s1 1.2 1.8 1.2h20c1.2,0,2-0.8,2-2V12c0-1.2-0.8-2-2-2ZM33,30h-5c-1.2,0-2-0.8-2-2s0.8-2,2-2h5c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM33,22h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M27,3.8c0-1-1-1.8-2-1.8H6c-1.2,0-2,0.8-2,2v32c0,1.2 0.8,2,2,2h23c0.6,0,1.2-0.2 1.6-0.6 0.4-0.4 0.6-1 0.4-1.6L27,3.8ZM12,10h7c1.2,0,2,0.8,2,2s-0.8,2-2,2h-7c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM12,18h8c1.2,0,2,0.8,2,2s-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM21,30h-9c-1.2,0-2-0.8-2-2s0.8-2,2-2h9c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M22 44L21 36"/><path d="M42 44V12H26L27 20L28 28L29 36L22 44H42Z"/><path d="M28 28H33"/><path d="M27 20H33"/><path d="M6 4H25L26 12L27 20L28 28L29 36H21H6V4Z"/><path d="M12 12H19"/><path d="M12 20H20"/><path d="M12 28H21"/>';
    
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

module.exports = NewspaperFolding;
