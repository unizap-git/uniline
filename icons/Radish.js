'use strict';

var React = require('react');

function Radish(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,4v6" fill="none"/>   <path d="M18,5l4,5" fill="none"/>   <path d="M30,5l-4,5" fill="none"/>   <path d="M24,8c-8.2,0-15,6.8-15,15.2s13,21.8,13.6,22.2c0.4 0.4 0.8 0.6 1.4 0.6s1,0,1.4-0.6c0.6-0.6,13.6-12.8,13.6-22.2s-6.8-15.2-15-15.2ZM10,20c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2ZM22,36h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h6c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,29h-7c-1.2,0-2-0.8-2-2s0.8-2,2-2h7c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M20,41.8c-0.6,0-1-0.2-1.4-0.6-4.4-4.8-9.6-12-9.6-18s1.2-6.8,3.2-9.4c0.6-0.8,2-1,2.8-0.4 0.8 0.6 1,2,0.4,2.8-1.6,2-2.4,4.4-2.4,7,0,3.8,3,9.2,8.4,15.4 0.8 0.8 0.6,2,0,2.8-0.4 0.4-0.8 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>   <path d="M34,34c-0.4,0-0.8,0-1-0.2-1-0.6-1.2-1.8-0.6-2.8 1.8-3,2.8-5.6,2.8-7.8s0.8-2,2-2,2,0.8,2,2c0,2.8-1.2,6.2-3.4,9.8-0.4 0.6-1 1-1.8 1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M37 23.2C37 32 24 44 24 44C24 44 11 32 11 23.2C11 15.9098 16.8203 10 24 10C31.1797 10 37 15.9098 37 23.2Z"/><path d="M24 4V10" stroke-miterlimit="2"/><path d="M18 5L22 10" stroke-miterlimit="2"/><path d="M30 5L26 10" stroke-miterlimit="2"/><path d="M12 20H20" stroke-miterlimit="2"/><path d="M29 27H36" stroke-miterlimit="2"/><path d="M16 34H22" stroke-miterlimit="2"/><path d="M13.812 15C12.0515 17.2521 11 20.1014 11 23.2C11 28.7547 16.1797 35.5844 20 39.8663"/><path d="M37.0005 23.2C37.0005 25.974 35.7087 29.066 33.9395 31.9999"/>';
    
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

module.exports = Radish;
