'use strict';

var React = require('react');

function NintendoSwitch(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.6,6.4c-2.4-2.4-5.6-2.4-11.6-2.4h-2c-1.2,0-2,0.8-2,2v36c0,1.2 0.8,2,2,2h2c6,0,9.4,0,11.6-2.4s2.4-5.6,2.4-11.6v-12c0-6,0-9.4-2.4-11.6ZM37,15c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2Z" fill="__FILL_COLOR__"/>   <path d="M20,4h-2c-6,0-9.4,0-11.6,2.4-2.4,2.4-2.4,5.6-2.4,11.6v12c0,6,0,9.4,2.4,11.6s5.6,2.4,11.6,2.4h2c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM15,35c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 18C6 12.3431 6 9.51472 7.75736 7.75736C9.51472 6 12.3431 6 18 6H20V42H18C12.3431 42 9.51472 42 7.75736 40.2426C6 38.4853 6 35.6569 6 30V18Z"/><path d="M42 18C42 12.3431 42 9.51472 40.2426 7.75736C38.4853 6 35.6569 6 30 6H28V42H30C35.6569 42 38.4853 42 40.2426 40.2426C42 38.4853 42 35.6569 42 30V18Z"/><path d="M35 13V15"/><path d="M13 33V35"/>';
    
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

module.exports = NintendoSwitch;
