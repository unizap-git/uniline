'use strict';

var React = require('react');

function Bear(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45,13c0-5.6-4.4-10-10-10s-6.4 1.8-8.2,4.8c-1.8-0.2-3.8-0.2-5.8,0-1.8-3-4.8-4.8-8.2-4.8C7.4,3,3,7.6,3,13s0.8,4.4,2.6,6.4c-0.8 1.8-1.6,4.2-1.6,6.6,0,10.2,9.2,19,20,19s20-8.8,20-19-0.8-4.8-1.6-6.6c1.6-1.8,2.6-4.2,2.6-6.4ZM20,17c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM29.4,34.4c-1.6 1.6-3.4,2.2-5.4,2.2s-3.8-0.8-5.4-2.2-0.8-2,0-2.8c0.8-0.8,2-0.8,2.8,0,0,0,0.4 0.4 0.6 0.4v-3.8c-0.6-0.6-1-1.4-1-2.2,0-1.6 1.4-3,3-3s3 1.4,3,3-0.4 1.6-1,2.2v3.8c0.2,0,0.4-0.4 0.6-0.4 0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8ZM28,21c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 13.0606C5 15.5392 6.29171 17.5214 8 19C6.92442 21.1464 6 23.4737 6 26C6 35.2215 14.1238 43 24 43C33.8762 43 42 35.2215 42 26C42 23.4737 41.0756 21.1464 40 19C41.7083 17.5214 43 15.4786 43 13C43 8.54825 39.3208 5 35 5C31.7266 5 29.167 7.06019 28 10C26.7347 9.73491 25.351 9.60606 24 9.60606C22.649 9.60606 21.2653 9.73491 20 10C18.833 7.06019 16.2734 5 13 5C8.67918 5 5 8.60886 5 13.0606Z"/><circle cx="20" cy="19" r="2"/><circle cx="28" cy="19" r="2"/><circle cx="24" cy="26" r="3"/><path d="M24 26V34"/><path d="M28 33C25.7238 35.2762 22.2762 35.2762 20 33"/>';
    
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

module.exports = Bear;
