'use strict';

var React = require('react');

function Phonograph(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3" ry="3" fill="none" stroke-miterlimit="2"/>   <path d="M24,12c-7.2,0-13,5.8-13,13s5.8,13,13,13,13-5.8,13-13-5.8-13-13-13ZM24,27c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M36,34h0c1.2,0,2,0.8,2,2h0c0,1.2-0.8,2-2,2h0c-1.2,0-2-0.8-2-2h0c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>   <path d="M28,20l8-8" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><circle cx="24" cy="25" r="11"/><rect x="22" y="23" width="4" height="4" rx="2"/><rect x="34" y="34" width="4" height="4" rx="2"/><path d="M28 20L36 12"/>';
    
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

module.exports = Phonograph;
