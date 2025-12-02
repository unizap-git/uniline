'use strict';

var React = require('react');

function WindTurbine(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,46c-1.2,0-2-0.8-2-2v-14c0-1.2 0.8-2,2-2s2,0.8,2,2v14c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M46.8,36c-0.2-0.4-5-9-15.8-14.4-0.4-12.8-5.2-18.8-5.4-19-0.8-1-2.4-1-3,0-0.2 0.2-5.2,6.2-5.4,19C6.4,26.2 1.4,35.6 1.2,36.2c-0.4 0.6-0.2 1.4,0,2s1 1 1.8 1,11.8,0,21-7.4c9.2,7.4,20.6,7.4,21,7.4 0.8,0,1.4-0.4 1.8-1 0.4-0.6 0.4-1.4,0-2ZM24,26c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 30V44"/><path d="M29 23C40 28 45 37 45 37C45 37 33 37 24 29C15 37 3 37 3 37C3 37 8 27 19 23C19 10 24 4 24 4C24 4 29 10 29 23Z"/><circle cx="24" cy="24" r="2"/>';
    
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

module.exports = WindTurbine;
