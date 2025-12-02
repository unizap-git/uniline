'use strict';

var React = require('react');

function Weight(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,2H7c-2.8,0-5,2.2-5,5v34c0,2.8,2.2,5,5,5h34c2.8,0,5-2.2,5-5V7c0-2.8-2.2-5-5-5ZM24,31c-1.6,0-3-1.4-3-3s0-0.4,0-0.6l-3.8-5.2c-0.6-0.8-0.4-2.2 0.4-2.8 0.8-0.6,2.2-0.4,2.8 0.4l3.8,5.2c1.4,0,2.6 1.4,2.6,3s-1.4,3-3,3ZM37.2,20.6c-0.4 0.4-0.8 0.4-1.2 0.4s-1.2-0.2-1.6-0.8c-3-3.6-6.4-5.2-10.4-5.2s-7.6 1.8-10.4,5.2c-0.8 0.8-2,1-2.8 0.2-0.8-0.8-1-2-0.2-2.8,3.8-4.4,8.2-6.8,13.6-6.8s9.8,2.2,13.6,6.8c0.8 0.8 0.6,2.2-0.2,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 4H7C5.34315 4 4 5.34315 4 7V41C4 42.6569 5.34315 44 7 44H41C42.6569 44 44 42.6569 44 41V7C44 5.34315 42.6569 4 41 4Z"/><path d="M12 19.0537C15.3249 15.0537 19.3249 13.0537 24 13.0537C28.6751 13.0537 32.6751 15.0537 36 19.0537"/><path d="M24 31C25.6569 31 27 29.6569 27 28C27 26.3431 25.6569 25 24 25C22.3431 25 21 26.3431 21 28C21 29.6569 22.3431 31 24 31Z"/><path d="M19 21L24.0083 28"/>';
    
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

module.exports = Weight;
