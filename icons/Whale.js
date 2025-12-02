'use strict';

var React = require('react');

function Whale(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.4,12.2c-0.4-0.6-1-1.2-1.8-1.2-0.8,0-1.4 0.4-1.8 1-0.4 0.8-2.4 1.6-3.4,2-1,0-2.4-0.8-2.8-1.2-0.4-0.6-1.2-1-2-1-0.8,0-1.4 0.8-1.6 1.6-0.6,3.4,0,6,2,7.6 0.4 0.4 0.6 0.6 0.6 0.6,0,0,0,0.2,0,0.2-0.4 0.4-1 0.4-1.4 0.4-1,0-2-0.8-2.8-1.8-5.4-8.4-11.4-9.6-14.4-9.6s0,0,0,0c-4.4,0-7.6 1.6-10,4.2-2.4,2.8-3,6.4-3,9-1.8,3.6-1.2,5.2 0.8,7.2,4.2,4,10.8,5.6,16.8,5.6s7.4-0.6,10-1.6c5.8-2.4,9.4-6.8,10.4-10.2,5.2-4,5.8-10.4,4.6-13ZM12,22c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16.0691 13C6.25336 13.3494 4.67583 21.0064 5.11403 24.7913C3.36116 27.9356 3.89597 28.7217 5.2104 30.0319C11.7835 36.1459 24.0534 35.7092 29.75 33.5256C35.7096 31.08 38.7486 26.4747 39.0407 24C44.2991 20.5063 44.4063 14.6013 43.676 13C42.896 14.3101 40.6474 15.2721 39.0407 16C37.2879 16.3494 34.7659 15.038 34.0355 13.8734C33.5343 16.5 34.0355 18.5 35.3501 19.5507C37.6376 21.2976 36.4754 23.0633 36.0372 23.5C34.1405 25.3902 30.5308 24.4905 28.7771 21.7343C24.0533 14.3101 18.9905 13 16.0691 13Z"/><path d="M5 28C7.83333 28.5321 13.4 29.5542 17 27"/><circle cx="12" cy="20" r="2"/>';
    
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

module.exports = Whale;
