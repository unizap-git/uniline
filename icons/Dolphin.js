'use strict';

var React = require('react');

function Dolphin(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40,33c0.4-12.4-5-19.8-8.8-22.8 0.6-2,1-2.6 1-2.6,0,0,0,0,0,0,0.6-0.4 0.8-1 0.8-1.8s-0.4-1.2-1-1.6c-3.4-1.8-6.4-0.6-8,0.4C14,0,8.8,6.4,6.8,9.2c-1.6 0.4-4,1.2-4.2,3.6,0,2,1.8,3.4,3.8,4.2l1.4 0.4c1 0.4,2.2 0.8,3.4 1.2 0.6,2.8 1.4,5 1.8,6l2-0.6-1.8 0.8c0.4 0.8 1.2 1.4,2.2 1.2 1,0,1.6-1 1.6-2,0-0.4 0.4-1.2 1-2.4,6.2,3.2,10.8,9.6,13.8,13.6-1,2.4-2.2,5.6-2.6,7.2-0.2 0.8,0,1.6 0.6,2.2 0.4 0.4 0.8 0.4 1.2 0.4s0.6,0,0.8-0.2l5.4-2.6,6.2 1.8c0.6,0,1.2,0,1.8-0.4 0.4-0.4 0.8-1 0.8-1.6,0-3.6-3.4-7-6-9ZM16,13c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24.0002 7.00002C14.2305 1.61313 9.68601 8.63202 8.00016 11.0004C2.33569 12.2184 5.14579 14.3237 7.00023 15.0004C8.21404 15.4064 11.1458 16.3233 13.0002 16.9999C13.4048 20.248 14.6631 23.1541 15.0002 23.9999C15.0002 23.1879 16.3259 20.3533 17.0002 18.9999C25.0923 22.248 30.7971 30.6015 34.0002 34.9999C32.7864 37.436 31.506 41.3082 31.0002 42.9999L37.0002 40L44.0002 42C44.0002 38.7519 39.8547 35.3534 38.0002 34C38.8095 21.0076 32.7091 13.1993 29.0002 11C29.4048 9.37598 30.1573 6.67671 31.0002 6.00002C27.7634 4.37598 25.1803 6.15418 24.0002 7.00002Z"/><circle cx="16" cy="11" r="2"/>';
    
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

module.exports = Dolphin;
