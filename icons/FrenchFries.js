'use strict';

var React = require('react');

function FrenchFries(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M21,22v-10c0-1.2-0.8-2-2-2h-3c-1.2,0-2,0.8-2,2v9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M35,21v-7c0-1.2-0.8-2-2-2h-3c-1.2,0-2,0.8-2,2v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M28,22V6c0-1.2-0.8-2-2-2h-3c-1.2,0-2,0.8-2,2v16" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M42,16.4c-0.6-0.4-1.6-0.4-2.2,0,0,0-6.6,4.6-15.8,4.6s-15.8-4.6-15.8-4.6c-0.6-0.4-1.6-0.4-2.2,0-0.6 0.4-1 1.2-0.8,2l4.8,26c0,1 1 1.6,2,1.6h24.4c1,0,1.8-0.6,2-1.6l4.8-26c0-0.8-0.2-1.6-0.8-2ZM24,38c-4.6,0-8-2.2-8-5s3.4-5,8-5,8,2.2,8,5-3.4,5-8,5Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M21 22V12C21 10.8954 20.1046 10 19 10H16C14.8954 10 14 10.8954 14 12V21"/><path d="M35 21V14C35 12.8954 34.1046 12 33 12H30C28.8954 12 28 12.8954 28 14V22"/><path d="M28 22V6C28 4.89543 27.1046 4 26 4H23C21.8954 4 21 4.89543 21 6V22"/><path d="M7 18C7 18 14 23 24 23C34 23 41 18 41 18L36.1819 44H11.8182L7 18Z"/><ellipse cx="24" cy="33" rx="6" ry="3"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = FrenchFries;
