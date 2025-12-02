'use strict';

var React = require('react');

function MemoryOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43,4H5c-1.2,0-2,0.8-2,2v14c0,1.2 0.8,2,2,2h38c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM13,15c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM21,15c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM35,15h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M43,26H5c-1.2,0-2,0.8-2,2v14c0,1.2 0.8,2,2,2h38c1.2,0,2-0.8,2-2v-14c0-1.2-0.8-2-2-2ZM13,37c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM21,37c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM35,37h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="28" width="38" height="14"/><rect x="5" y="6" width="38" height="14"/><rect x="11" y="11" width="4" height="4" rx="2"/><rect x="11" y="33" width="4" height="4" rx="2"/><rect x="19" y="11" width="4" height="4" rx="2"/><rect x="19" y="33" width="4" height="4" rx="2"/><path d="M31 13H35"/><path d="M31 35H35"/>';
    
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

module.exports = MemoryOne;
