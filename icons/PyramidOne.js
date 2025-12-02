'use strict';

var React = require('react');

function PyramidOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M34.8,41.2l-14-28c-0.6-1.4-3-1.4-3.6,0L3.2,41.2c-0.4 0.6-0.2 1.4,0,2s1 1 1.8 1h10c-0.4,0-0.6,0-1-0.2-1-0.6-1.4-1.8-0.8-2.8l9-17c0.6-1 1.8-1.4,2.8-0.8 1 0.6 1.4 1.8 0.8,2.8l-9,17c-0.4 0.6-1 1-1.8 1h18c0.6,0,1.4-0.4 1.8-1s0.4-1.4,0-2Z" fill="__FILL_COLOR__"/>   <path d="M33,42h10.4l-8.4-14-4.4,8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M26,26.4c6.2-1.6,10-8,8.4-14.2-1.6-6.2-8-10-14.2-8.4-6.2 1.6-10,8-8.4,14.2 0.4 1.6 1,2.8,2,4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M20,42h-10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M22.4,21l5,10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M19 14L33 42H5L19 14Z"/><path d="M24 25L15 42"/><path d="M33 42H43.5L35 28L30.5 36"/><path d="M25.9836 26.3959C32.2118 24.8136 35.9781 18.482 34.3959 12.2538C32.8136 6.02557 26.482 2.25926 20.2538 3.84151C14.0255 5.42376 10.2592 11.7554 11.8415 17.9836C12.2277 19.5037 12.8968 20.8772 13.7782 22.0621"/><path d="M20 42H10"/><path d="M22.5 21L27.5 31"/>';
    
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

module.exports = PyramidOne;
