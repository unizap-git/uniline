'use strict';

var React = require('react');

function ClothesPantsShort(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,11.8c0-1-1-1.8-2-1.8h-16s0,0,0,0c0,0,0.2,0,0.4,0,0,0,0.2,0,0.4,0,0,0,0,0,0,0,0,0,0,0,0.2,0,0,0,0.2,0,0.4 0.2,0,0,0,0.2 0.2 0.4,0,0,0,0,0,0.2l3,7c0.4 1,0,2.2-1,2.6-0.2,0-0.6,0-0.8,0-0.8,0-1.6-0.4-1.8-1.2l-1.4-3.2-2,3.8c-0.4 0.6-1 1-1.8 1s-0.6,0-1-0.2c-1-0.6-1.4-1.8-0.8-2.8l4-7.6s0,0,0-0.2c0,0,0-0.2 0.2-0.4,0,0,0.2,0,0.4-0.2,0,0,0,0,0.2,0s0,0,0,0c0,0,0.2,0,0.4,0,0,0,0,0,0.2,0h-16c-1,0-2,0.8-2,1.8l-2,24c0,0.6,0,1.2 0.6 1.6 0.4 0.4 1 0.6 1.4 0.6h15.2c1,0,1.8-0.6,2-1.6l1-3.6 1,3.6c0.2 0.8 1 1.6,2,1.6h15.2c0.6,0,1-0.2 1.4-0.6 0.4-0.4 0.6-1 0.6-1.6l-2-24Z" fill="__FILL_COLOR__"/>   <path d="M18,12h12" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 36L8.00001 12H40L42 36H26.8421L24 25L21.1579 36H6Z"/><path d="M24 12L27 19"/><path d="M24 12L20 19.5"/><path d="M18 12H30"/>';
    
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

module.exports = ClothesPantsShort;
