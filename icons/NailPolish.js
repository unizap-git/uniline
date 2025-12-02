'use strict';

var React = require('react');

function NailPolish(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M27.8,24h-7.8c-1,0-2.2-0.4-3-1.2-0.8-0.8-1.2-1.8-1-3l0.8-14c0-2.2 1.8-3.8,4-3.8h6.2c2.2,0,3.8 1.6,4,3.8l0.8,14c0,1-0.4,2.2-1,3s-1.8 1.2-3 1.2ZM20.8,6l-0.8,14h7.8l-0.8-14h-6.2Z" fill="__FILL_COLOR__"/>   <path d="M31,20h-14c-4.4,0-8,3.6-8,8v13c0,2.8,2.2,5,5,5h20c2.8,0,5-2.2,5-5v-13c0-4.4-3.6-8-8-8ZM24,36c-1.6,0-3-1.4-3-3s1.4-3,3-3,3 1.4,3,3-1.4,3-3,3Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18.8951 5.88906C18.9539 4.82923 19.8305 4 20.892 4H27.108C28.1695 4 29.0461 4.82923 29.1049 5.88906L29.8827 19.8891C29.9464 21.0355 29.034 22 27.8858 22H20.1142C18.966 22 18.0536 21.0355 18.1173 19.8891L18.8951 5.88906Z"/><path d="M11 28C11 24.6863 13.6863 22 17 22H31C34.3137 22 37 24.6863 37 28V41C37 42.6569 35.6569 44 34 44H14C12.3431 44 11 42.6569 11 41V28Z"/><circle cx="24" cy="33" r="3"/>';
    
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

module.exports = NailPolish;
