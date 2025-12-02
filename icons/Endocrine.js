'use strict';

var React = require('react');

function Endocrine(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M37.2,13.8c-0.4-0.6-1-0.8-1.8-0.8s-1.2 0.4-1.6 1c-1.6,2.8-2.8,4.2-3.6,5v-0.6c0-2.2,0-5.4-1.6-8.2-1.8-3.4-4.8-6.2-9.2-8.2-0.6-0.2-1.4-0.2-2,0.2s-0.8 1.2-0.8 1.8c0.6,5 0.2,7.6-0.2,8.6,0,0.4-1.4 1.8-2.4,2.6-3.4,3.2-8.6,8.2-8,15.6 1,9.4,7.2,14.8,17,14.8s18.4-6.6,18.8-15.8c-1.4-10.2-1.4-11.8-4.6-16h0ZM26.8,38.4c-1.4 1.2-3 1.6-4.6 1.6s-1.4,0-2-0.2c-2.2-0.6-4.6-2.4-5.2-5.8-0.6-3.6 1.2-7.6,5.4-11.4 0.6-0.6 1.4-0.6,2-0.4s1.2 0.8 1.2 1.6c0.2,2.2 0.8,3.8 1.8,4.8,2.2,2.4,3.2,4.4,3.2,6.4s-0.8,2.4-1.8,3.4h0Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M23.1466 44C31.2933 44 40 43.0106 40 30.1802C40 23.9643 38.5085 18.9042 35.5256 15C32.7392 19.6667 30.674 22 29.3299 22C27.3139 22 29.3299 15.9107 26.9987 11.2914C25.4445 8.21194 22.6879 5.78146 18.7289 4C19.2794 8.43691 19.1603 11.6554 18.3715 13.6554C17.1882 16.6554 7.15114 21.91 8.05783 30.9349C8.96453 39.9599 15 44 23.1466 44Z"/><path d="M21.7076 24.0083C17.9028 27.4666 16.2811 30.6674 16.8427 33.6109C17.3261 36.1448 19.2487 37.3764 20.6969 37.7735C21.8196 38.0814 23.7635 38.2536 25.5004 36.7067C27.3402 35.0682 26.6071 32.7388 23.9392 29.8571C22.8138 28.6415 22.0699 26.6919 21.7076 24.0083Z"/>';
    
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

module.exports = Endocrine;
