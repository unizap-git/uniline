'use strict';

var React = require('react');

function DatabaseSearch(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M34,12v9c-3,0-5.6 1.2-7.4,3.4-1.6 1.8-2.6,4.2-2.6,6.6s0,1.2,0,1.6c0.6,3,2.4,5.6,5,7-2.6 0.8-6.2 1.2-10,1.2-8.2,0-15-2.2-15-5V12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,12c0,2.8-6.8,5-15,5s-15-2.2-15-5,6.8-5,15-5,15,2.2,15,5Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,28c0,2.8,6.8,5,15,5s3.6,0,5.2-0.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,20c0,2.8,6.8,5,15,5s5.4-0.2,7.6-0.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,19c-3.4,0-6.6 1.4-9,4-2,2.2-3,5-3,8s0,1.4,0,2c0.6,3.6,2.8,6.6,6,8.4 1.8 1,3.8 1.6,6,1.6,6.6,0,12-5.4,12-12s-5.4-12-12-12ZM42.4,39.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-3-3c-0.8 0.4-1.6 0.6-2.6 0.6-3.4,0-6-2.6-6-6s2.6-6,6-6,6,2.6,6,6-0.2 1.8-0.6,2.6l3,3c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M34,43c-1.2,0-2-0.8-2-2s0.8-2,2-2c4.4,0,8-3.6,8-8s0.8-2,2-2,2,0.8,2,2c0,6.6-5.4,12-12,12Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M34 12V20V21C31.0449 21 28.3892 22.2818 26.5585 24.3198C24.9678 26.0906 24 28.4323 24 31C24 31.5789 24.0492 32.1463 24.1436 32.6983C24.6579 35.7046 26.5143 38.2529 29.0741 39.7046C26.4116 40.5096 22.8776 41 19 41C10.7157 41 4 38.7614 4 36V28V20V12"/><path d="M44 31C44 36.5228 39.5228 41 34 41C32.2091 41 30.5281 40.5292 29.0741 39.7046C26.5143 38.2529 24.6579 35.7046 24.1436 32.6983C24.0492 32.1463 24 31.5789 24 31C24 28.4323 24.9678 26.0906 26.5585 24.3198C28.3892 22.2818 31.0449 21 34 21C39.5228 21 44 25.4772 44 31Z"/><path d="M34 12C34 14.7614 27.2843 17 19 17C10.7157 17 4 14.7614 4 12C4 9.23858 10.7157 7 19 7C27.2843 7 34 9.23858 34 12Z"/><path d="M4 28C4 30.7614 10.7157 33 19 33C20.807 33 22.5393 32.8935 24.1436 32.6983"/><path d="M4 20C4 22.7614 10.7157 25 19 25C21.7563 25 24.339 24.7522 26.5585 24.3198"/><path d="M36.8281 33.8281L40.9997 37.9997"/><path d="M38 31C38 32.1046 37.5523 33.1046 36.8284 33.8284C36.1046 34.5523 35.1046 35 34 35C31.7909 35 30 33.2091 30 31C30 28.7909 31.7909 27 34 27C36.2091 27 38 28.7909 38 31Z"/><path d="M44 31C44 36.5228 39.5228 41 34 41"/>';
    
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

module.exports = DatabaseSearch;
