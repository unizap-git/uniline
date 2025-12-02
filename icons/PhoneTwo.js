'use strict';

var React = require('react');

function PhoneTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM36,31.6c0,1.4-0.6,2.8-1.8,3.6-0.8 0.6-1.6 0.8-2.4 0.8s-1,0-1.4-0.2c-3.6-1.2-8.4-3.2-11.6-6.6s-5.4-8.2-6.6-11.6c-0.4-1.4-0.2-2.6 0.6-3.8 0.8-1.2,2.2-1.8,3.6-1.8h3.2c1.2,0,2.2 0.6,2.8 1.6l1.4,2.6c0.6 1 0.6,2,0,3l-0.8 1.8c0,0.6 0.6 1.6 1.4,2.4 0.8 0.8 1.8 1.2,2.4 1.4l2-0.8c0.8-0.4,2-0.4,2.8,0l2.8 1.6c1 0.6 1.6 1.6 1.6,2.8v3.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 6H9C7.34315 6 6 7.34315 6 9V39C6 40.6569 7.34315 42 9 42H39C40.6569 42 42 40.6569 42 39V9C42 7.34315 40.6569 6 39 6Z"/><path d="M19.4401 14C19.8845 14 20.2939 14.241 20.5096 14.6295L22.006 17.3249C22.2019 17.6778 22.2111 18.1047 22.0305 18.4658L21 21C21 21 21.2517 23.2517 23 25C24.7484 26.7483 27 27 27 27L29.5266 25.9625C29.8879 25.7818 30.315 25.7911 30.6681 25.9874L33.3711 27.4902C33.7593 27.7061 34 28.1153 34 28.5594V31.6625C34 33.2428 32.5321 34.3842 31.0348 33.8789C27.9595 32.8413 23.1858 30.8656 20.1601 27.8398C17.1345 24.8142 15.1587 20.0405 14.121 16.9652C13.6158 15.4679 14.7572 14 16.3375 14H19.4401Z"/>';
    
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

module.exports = PhoneTwo;
