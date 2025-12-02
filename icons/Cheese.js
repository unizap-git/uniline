'use strict';

var React = require('react');

function Cheese(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43,20c0-2.2-18.2-11.8-22.8-14.4-0.6-0.4-1.6-0.2-2.2 0.2l-13,10.2" fill="none"/>   <path d="M43.6,18.8c-1-0.8-2.4-1.2-3.6-1-9 1.6-26.6-2.6-31.8-4-1.2-0.4-2.4,0-3.4 0.8-1 0.8-1.6,2-1.6,3.2v22.2c0,1 0.4,2.2 1.2,3 0.8 0.8 1.8 1,2.8 1s0,0,0.2,0l34-1.8c2.2,0,3.8-1.8,3.8-4v-16.2c0-1.2-0.6-2.4-1.4-3.2ZM12,27c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM18,36c-2.2,0-4-1.8-4-4s1.8-4,4-4,4,1.8,4,4-1.8,4-4,4ZM25,29c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM34,34c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M43 20C43 17.8285 24.8921 8.11198 20.134 5.59629C19.4394 5.22904 18.603 5.31194 17.9852 5.79737L5 16"/><path d="M5 17.6522C5 16.3232 6.2688 15.3543 7.55521 15.688C13.9619 17.3498 30.8602 21.3331 40.1615 19.7589C41.5557 19.523 43 20.5369 43 21.951V38.1025C43 39.1662 42.1674 40.0438 41.1051 40.0997L7.10512 41.8892C5.96083 41.9494 5 41.0378 5 39.892V17.6522Z"/><circle cx="12" cy="25" r="2"/><circle cx="25" cy="27" r="2"/><circle cx="34" cy="32" r="2"/><circle cx="18" cy="32" r="2"/>';
    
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

module.exports = Cheese;
