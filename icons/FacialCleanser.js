'use strict';

var React = require('react');

function FacialCleanser(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15,34v10h18v-10" fill="none"/>   <g>     <path d="M24.4,16.8c-0.6 1.2-1.4,2.4-2.4,3.6-0.4 0.4-0.2 1,0,1.6 0.4 0.8 1.4 1.6,2.2 1.6s2-0.6,2.6-1.4c0-0.2 0.4-0.8 0.2-1.2-0.4-1-1.4-2.6-2.4-4Z" fill="__FILL_COLOR__"/>     <path d="M39.6,5c-1.6-2-4-3-7.6-3h-16c-4.4,0-6.6 1.6-7.6,3.2-2,2.6-1.2,5.6-1,6.4l6.2,24.4h21l0.4-1.4c0,0,4.6-17.8,5.8-23 0.6-2.4,0-4.8-1.2-6.6ZM30,24.2c-1.2,2-3.6,3.2-5.8,3.2s-4.6-1.6-5.8-3.8c-1-2-0.6-4.2 0.6-5.8 1.4-1.8,2.8-4.4,3.4-5.6 0.2-0.6 0.8-1 1.6-1.2 0.6,0,1.4,0,1.8 0.8 1.2 1.4,4,5.4,5,7.6 0.6 1.6 0.4,3.4-0.6,5Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 34V44H33V34"/><path d="M31.935 4.00006L15.9855 4.00006C9.04201 4.00006 8.51255 8.60541 9.24893 11.0399L14.9891 34H32.9312C32.9312 34 37.5745 16.1827 38.8188 11.0399C39.4079 8.60542 38.9097 3.98264 31.935 4.00006Z"/><path d="M20.4876 19.0909C22.1273 17.1458 23.3912 14.4588 24.0744 13C25.27 14.4588 27.8662 18.1184 28.686 20.0634C29.7109 22.4947 27.1488 25.4122 24.0744 25.4122C21 25.4122 18.4379 21.5222 20.4876 19.0909Z"/>';
    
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

module.exports = FacialCleanser;
