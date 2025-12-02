'use strict';

var React = require('react');

function AddPrint(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,19h-6V6h36v13h-6" fill="none"/>   <path d="M36,10H12c-1.2,0-2,0.8-2,2v32c0,0.8 0.4 1.4 1.2 1.8 0.6 0.4 1.4 0.2,2,0l4.8-3.6,4.8,3.6c0.8 0.6 1.6 0.6,2.4,0l4.8-3.6,4.8,3.6c0.4 0.2 0.8 0.4 1.2 0.4s0.6,0,1-0.2c0.6-0.4 1-1 1-1.8V12c0-1.2-0.8-2-2-2ZM28,28h-2v2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12 19H6V6H42V19H36"/><path d="M12 12H36V44L30 39.5556L24 44L18 39.5556L12 44V12Z"/><path d="M20 26H28"/><path d="M24 22L24 30"/>';
    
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

module.exports = AddPrint;
