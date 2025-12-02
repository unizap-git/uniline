'use strict';

var React = require('react');

function ApplicationOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,12.2L25,2.2c-0.6-0.4-1.4-0.4-2,0L6,12.2c-0.6 0.4-1 1-1 1.8v20c0,0.8 0.4 1.4 1 1.8l17,10c0.4,0,0.6 0.2 1 0.2s0.8,0,1-0.2l17-10c0.6-0.4 1-1 1-1.8V14c0-0.8-0.4-1.4-1-1.8ZM33,20.6l-7,4.4v7.8c0,1.2-0.8,2-2,2s-2-0.8-2-2v-7.8l-7-4.4c-1-0.6-1.2-1.8-0.6-2.8 0.6-1 1.8-1.2,2.8-0.6l7,4.4,7-4.4c1-0.6,2.2-0.2,2.8 0.6s0.4,2.2-0.6,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 13.9997L24 4L7 13.9997V33.9998L24 44L41 33.9998V13.9997Z"/><path d="M16 18.9976L23.9932 24.0002L31.9951 18.9976"/><path d="M24 24V33"/>';
    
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

module.exports = ApplicationOne;
