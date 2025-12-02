'use strict';

var React = require('react');

function SaveOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M39.4,4h-7.4c1.2,0,2,0.8,2,2v18c0,1.2-0.8,2-2,2H15c-1.2,0-2-0.8-2-2V6c0-1.2 0.8-2,2-2h-6.2c-2.6,0-4.8,2.2-4.8,4.8v30.6c0,2.6,2.2,4.6,4.8,4.6h30.6c2.6,0,4.6-2.2,4.6-4.6V8.8c0-2.6-2.2-4.8-4.6-4.8Z" fill="__FILL_COLOR__"/>     <path d="M24,13v4c0,1.2 0.8,2,2,2s2-0.8,2-2v-4c0-1.2-0.8-2-2-2s-2,0.8-2,2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M11,6h25" fill="none" stroke-miterlimit="2"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39.3 6H8.7C7.20883 6 6 7.20883 6 8.7V39.3C6 40.7912 7.20883 42 8.7 42H39.3C40.7912 42 42 40.7912 42 39.3V8.7C42 7.20883 40.7912 6 39.3 6Z"/><path d="M32 6V24H15V6H32Z"/><path d="M26 13V17"/><path d="M10.9971 6H35.9986"/>';
    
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

module.exports = SaveOne;
