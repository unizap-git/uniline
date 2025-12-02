'use strict';

var React = require('react');

function HotelDoNotClean(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,15v-1c0-5.6-4.4-10-10-10s-10,4.4-10,10M33,15c0,12-20,12-20,12v17h20V15Z" fill="none"/>   <path d="M13,27v17h20V15c0,12-20,12-20,12ZM27.4,36.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-1.6-1.6-1.6 1.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l1.6-1.6-1.6-1.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l1.6 1.6 1.6-1.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-1.6 1.6 1.6 1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13 27C13 27 33 27 33 15V44H13V27Z"/><path d="M33 15V14C33 8.47715 28.5228 4 23 4C17.4772 4 13 8.47715 13 14M33 15C33 27 13 27 13 27V44H33V15Z"/><path d="M20 32L26 38"/><path d="M26 32L20 38"/>';
    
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

module.exports = HotelDoNotClean;
