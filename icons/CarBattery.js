'use strict';

var React = require('react');

function CarBattery(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M11,6H3v6h8v-6Z" fill="__FILL_COLOR__"/>   <path d="M43,6h-8v6h8v-6Z" fill="__FILL_COLOR__"/>   <path d="M43,10H3c-1.2,0-2,0.8-2,2v30c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V12c0-1.2-0.8-2-2-2ZM15,23h-1v1c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1h1c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM37,23h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M43 12H3V42H43V12Z"/><path d="M11 6H3V12H11V6Z"/><path d="M43 6H35V12H43V6Z"/><path d="M9 21H15"/><path d="M31 21H37"/><path d="M12 18V24"/>';
    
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

module.exports = CarBattery;
