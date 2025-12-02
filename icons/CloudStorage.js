'use strict';

var React = require('react');

function CloudStorage(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M44,27H4c-1.2,0-2,0.8-2,2v13c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-13c0-1.2-0.8-2-2-2ZM35.6,38c-1.4,0-2.4-1.2-2.4-2.4s1.2-2.4,2.4-2.4,2.4 1.2,2.4,2.4-1.2,2.4-2.4,2.4Z" fill="__FILL_COLOR__"/>   <path d="M4,29L9,5h30l5,24" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,16c-2.2,0-4,1.4-4,3.4s2,3.4,4.6,3.4h1.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M29,16c2,0,4,1,4,3.4s-2.2,3.4-4.8,3.4h-1.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M29,16c0-3-2-5-5-5s-5,2-5,5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M20,23h8" fill="none" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 29H4V42H44V29Z"/><path d="M35.5 38C36.8807 38 38 36.8807 38 35.5C38 34.1193 36.8807 33 35.5 33C34.1193 33 33 34.1193 33 35.5C33 36.8807 34.1193 38 35.5 38Z"/><path d="M4 28.9998L9.03837 4.99902H39.0205L44 28.9998"/><path d="M19.006 16.0259C16.8635 16.0259 15 17.5124 15 19.5128C15 21.9998 17.0947 22.9998 19.6973 22.9998C20.1437 22.9998 20.5567 22.9998 20.9768 22.9998"/><path d="M29.007 16.0259C31.1039 16.0259 33 16.9994 33 19.5128C33 21.9998 30.8902 22.9998 28.2877 22.9998C27.8412 22.9998 27.4013 22.9998 26.9871 22.9998"/><path d="M29.0069 16.0261C29.0069 13.0423 27.0231 11 23.9998 11C20.9766 11 19.0059 12.9927 19.0059 16.0261"/><path d="M20 23H28"/>';
    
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

module.exports = CloudStorage;
