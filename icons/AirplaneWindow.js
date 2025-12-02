'use strict';

var React = require('react');

function AirplaneWindow(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M10,15h28c1,0,1.8 0.8,2,1.6-0.6-8.2-7.6-14.6-16-14.6s-15.2,6.4-16,14.6c0-1 1-1.6,2-1.6ZM22,9h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M38,19H10c-1,0-1.8-0.8-2-1.8,0,0.2,0,0.6,0,0.8v12c0,4.2 1.6,7.8,4.2,10.8,0-0.2,0-0.4,0-0.8,0-1.2 0.8-2,2-2s1.6,0,1.6-1.6 0.4-1.4 1-1.8 1.4-0.4,2,0c0.8 0.6,2,0.4,2.8,0,0.4-0.2 0.6-0.4 0.6-0.6,0-1,0-1.6-4-1.6s-1.2-0.4-1.6-0.8c-0.4-0.6-0.4-1.2-0.2-1.8,0,0,0-0.6-0.6-1.4-0.6-0.4-3.2-0.6-5.4-0.4-1,0-2-0.6-2.2-1.8,0-1 0.6-2,1.8-2.2 1.4,0,6.6-0.6,8.6 1.6 1 1 1.4,2,1.6,2.8,2.6 0.2,6,1.2,6,5.6s-1,3.2-2.8,4.2c-1.2 0.6-2.8 1-4.2 0.8-0.8,2-2.4,3-5,3s-0.4,0-0.8,0c2.8,2.6,6.6,4.2,10.8,4.2,7.8,0,14.2-5.6,15.8-13,0,0.2-0.4 0.4-0.6 0.6-1 0.6-2,1-3 1s-1,0-1.6-0.2c-0.8-0.2-1.8-0.8-2.6-2-1.4,0-2.8,0-3.8-0.8-1.2-0.8-2-2.4-2-4s1-3.4,2.4-4.4c0.6-0.2 1-0.4 1.6-0.6 0.2-0.8 0.8-1.6 1.8-2.4,2.4-1.6,6,0.4,7.2 1 1 0.6 1.2 1.8 0.8,2.8-0.6 1-1.8 1.2-2.8 0.8-1-0.6-2.6-1.2-3-1,0,0,0,0.8,0,0.8 0.2 0.8,0,1.6-0.8,2.2-0.6 0.4-1.6 0.4-2.2,0,0,0-0.4,0-0.6,0-0.2,0-0.4 0.4-0.4 0.8s0,0.6 0.2 0.6c0.4 0.2 1 0.4,2,0,0.6-0.2 1,0,1.6,0,0.4 0.2 0.8 0.6 1 1.2,0,0.4 0.4 1 0.8 1.2 0.4,0,0.8,0,1.2-0.2 1-0.6,2.2-0.4,2.8 0.6,0,0,0.2 0.4 0.2 0.6,0-0.6,0-1,0-1.6v-12c0-0.2,0-0.6,0-0.8,0,1-1 1.8-2,1.8Z" fill="__FILL_COLOR__"/>   </g>   <path d="M25,46c-1.2,0-2-0.8-2-2s0.8-2,2-2c6,0,11-5,11-11v-13c0-6.6-5.4-12-12-12s-2-0.8-2-2,0.8-2,2-2c8.8,0,16,7.2,16,16v13c0,8.2-6.8,15-15,15Z" fill="__FILL_COLOR__"/>   <path d="M23,46c-8.2,0-15-6.8-15-15v-13C8,9.2,15.2,2,24,2s2,0.8,2,2-0.8,2-2,2c-6.6,0-12,5.4-12,12v13c0,6,5,11,11,11s2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10 18C10 10.268 16.268 4 24 4C31.732 4 38 10.268 38 18V30C38 37.732 31.732 44 24 44C16.268 44 10 37.732 10 30V18Z"/><path d="M10 17L38 17"/><path d="M22 11L26 11"/><path d="M10 26C10 26 15.4 25.4 17 27C18.6 28.6 18 30.3687 18 30.3687C21 30.3687 24 30.527 24 34C24 36.5 20 38 17.5 36.3687C17.5 38.5 17 40 14 40"/><path d="M38 23C38 23 34.5 21 33 22C31.5 23 32 25 32 25C30.5 24 28 25 28 27.5C28 30 30.5 31 33 30C34 33 36.5 33 38 32"/><path d="M25 44V44C32.1797 44 38 38.1797 38 31V18C38 10.268 31.732 4 24 4V4"/><path d="M23 44V44C15.8203 44 10 38.1797 10 31V18C10 10.268 16.268 4 24 4V4"/>';
    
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

module.exports = AirplaneWindow;
