'use strict';

var React = require('react');

function English(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM20.4,22c1.2,0,2,0.8,2,2s-0.8,2-2,2h-5.6v3h5.6c1.2,0,2,0.8,2,2s-0.8,2-2,2h-7.6c-1.2,0-2-0.8-2-2v-14c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2h-6v3h5.6ZM37,31c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6.4c0-1.4-1.2-2.4-2.4-2.4s-2.4 1.2-2.4,2.4v6.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-12c0-1.2 0.8-2,2-2s1.6 0.6,2,1.6c0.8-0.4 1.6-0.6,2.6-0.6,3.6,0,6.4,3,6.4,6.4v6.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M13 31V17H21"/><path d="M13 24H20.5"/><path d="M13 31H20.5"/><path d="M26 31L26 19"/><path d="M26 31L26 24.5C26 22.0147 28.0147 20 30.5 20V20C32.9853 20 35 22.0147 35 24.5L35 31"/>';
    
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

module.exports = English;
