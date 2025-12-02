'use strict';

var React = require('react');

function Cattle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44.4,3.4c-3.6-3.6-9.6,0-12.6,2.8-2.4-1.4-5-2.2-7.8-2.2s-5.4 0.8-7.8,2.2C13.2,3.4,7.2,0,3.6,3.4s-1.8,3.8-1.6,4.8c0.6,2.2,2.6,3.6,4.4,4,1.4 0.4,2.6 1.2,3.4,2.2-0.6 1.8-0.8,3.8-0.6,5.6l1.4,14.2c0.8,6.6,6.4,11.8,13,11.8s12.4-5,13-11.8l1.4-14.2c0-1.8,0-3.8-0.6-5.6 0.8-0.8,2-1.8,3.4-2.2 1.8-0.4,3.8-1.8,4.4-4,0.2-1 0.4-2.8-1.6-4.8ZM29,16c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM19,16c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM7.6,8.4c-0.6,0-1.4-0.8-1.6-1.2,0-0.4 0.2-0.8 0.4-1 1-1,4.2 0.4,6.6,2.6-0.4 0.6-1 1.2-1.4 1.8-1-0.8-2.4-1.8-4.2-2.2ZM21,36c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM27,36c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM35.6,32.2c-0.4 0.4-1 0.8-1.6 0.8s-1,0-1.2-0.4c-8.4-7-15.4-1.8-17.4,0-0.8 0.8-2,0.6-2.8,0-0.8-0.8-0.6-2,0-2.8,5-4.6,14-7.2,22.6,0,0.8 0.8 1,2,0.2,2.8ZM40.6,8.4c-1.8 0.4-3.2 1.4-4.2,2.2-0.4-0.6-0.8-1.2-1.4-1.8,2.4-2,5.6-3.6,6.6-2.6 0.2 0.2 0.6 0.6 0.4 1,0,0.4-0.8 1-1.6 1.2Z" fill="__FILL_COLOR__"/>   <rect x="10.4" y="25" width="4" height="9.6" transform="translate(-1.5 .7) rotate(-6)" fill="__FILL_COLOR__"/>   <rect x="30.8" y="27.8" width="9.6" height="4" transform="translate(1.1 31) rotate(-84)" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M11.4651 19.9231C10.6818 12.4814 16.5167 6 23.9995 6C31.4823 6 37.3173 12.4814 36.5339 19.9231L35.0464 34.055C34.4513 39.7083 29.6841 44 23.9995 44C18.315 44 13.5478 39.7083 12.9527 34.0549L11.4651 19.9231Z"/><path d="M13.9995 31C17.4916 27.8746 25.4281 23.8297 33.9995 31"/><circle cx="18.9995" cy="18" r="2"/><circle cx="20.9995" cy="34" r="2"/><circle cx="28.9995" cy="18" r="2"/><circle cx="26.9995" cy="34" r="2"/><path d="M33 7.91262C35.1667 5.91262 40.3923 2.30498 43 4.91262C45.6077 7.5203 43 9.9126 41 10.4126C38.5 11.0376 36.8 12.7128 36 13.9128"/><path d="M15.0962 7.91262C12.9295 5.91262 7.70391 2.30498 5.09619 4.91262C2.48848 7.5203 5.09619 9.9126 7.09619 10.4126C9.59619 11.0376 11.2962 12.7128 12.0962 13.9128"/><path d="M12 25L13 34.5"/><path d="M36 25L35 34.5"/>';
    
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

module.exports = Cattle;
