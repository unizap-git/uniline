'use strict';

var React = require('react');

function Deer(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,12.6c-1.2-1.2-2.8-1.6-4.6-1.2-1.6 0.2-3 1-4.2,2.4-0.6 0.6-1.2 1.4-1.6,2.2-0.4-0.2-0.8-0.4-1.2-0.6,3.4-2.6,5.8-6.6,5.8-11.2s-0.8-2-2-2-2,0.8-2,2c0,2.4-1,4.8-2.4,6.4 0.2-1 0.4-2.2 0.4-3.4s-0.8-2-2-2-2,0.8-2,2c0,4.2-2.2,7-4,7s-4-2.8-4-7-0.8-2-2-2-2,0.8-2,2,0,2.4 0.4,3.4c-1.4-1.8-2.4-4-2.4-6.4s-0.8-2-2-2-2,0.8-2,2c0,4.6,2.2,8.8,5.8,11.2-0.4,0-0.8 0.4-1.2 0.6-0.4-0.8-1-1.6-1.6-2.2h0c-2.8-2.8-6.6-3.2-8.8-1-2.2,2.2-1.8,6,1,8.8 1.6 1.6,3.4,2.4,5,2.4,0,1,0,2,0,3.2,0,7.6,5.6,19,14,19s14-11.4,14-19,0-2.2,0-3.2c0.2,0,0.4,0,0.8,0,1.6-0.2,3-1,4.2-2.4h0c2.8-2.8,3.2-6.6 1-8.8ZM20,28c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM24,36c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM28,28c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M36 27C36 34.2165 30.6274 44 24 44C17.3726 44 12 34.2165 12 27C12 19.7835 13.5 16 24 16C34.5 16 36 19.7835 36 27Z"/><ellipse rx="5" ry="3.5" transform="matrix(0.707107 -0.707107 -0.707107 -0.707107 38.9996 17.5003)"/><ellipse cx="8.99963" cy="17.4997" rx="5" ry="3.5" transform="rotate(45 8.99963 17.4997)"/><path d="M12 4C12 10.6274 17.3726 16 24 16C30.6274 16 36 10.6274 36 4"/><path d="M18 7C18 11.9706 20.6863 16 24 16C27.3137 16 30 11.9706 30 7"/><circle cx="19.9995" cy="26" r="2"/><circle cx="23.9995" cy="34" r="2"/><circle cx="27.9995" cy="26" r="2"/>';
    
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

module.exports = Deer;
