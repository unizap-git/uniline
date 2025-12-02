'use strict';

var React = require('react');

function Monkey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M13.2,21c-0.8-1.4-1.2-3.2-1.2-4.8,0-6.2,5.4-11.2,12-11.2s12,5,12,11.2-0.4,3.4-1.2,4.8" fill="none" stroke-miterlimit="2"/>   <path d="M24,17c-9.4,0-17,6.2-17,14s7.6,14,17,14,17-6.2,17-14-7.6-14-17-14ZM32,35.2c-2.2,2.2-5,3.2-8,3.2s-6-1.2-8.4-3.4c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0c3,3,7.8,3.2,10.6 0.2 0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M12,23c-3.4,0-6-2.2-6-5s2.6-5,6-5" fill="none" stroke-miterlimit="2"/>   <path d="M36,23c3.4,0,6-2.2,6-5s-2.6-5-6-5" fill="none" stroke-miterlimit="2"/>   <circle cx="20" cy="14" r="2" fill="__FILL_COLOR__"/>   <circle cx="28" cy="14" r="2" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13.2 21C12.4312 19.531 12 17.8817 12 16.1389C12 9.98704 17.3726 5 24 5C30.6274 5 36 9.98704 36 16.1389C36 17.8817 35.5688 19.531 34.8 21"/><ellipse cx="24" cy="31" rx="15" ry="12"/><path d="M30.5177 33.8742C26.8486 37.5433 20.7965 37.44 17 33.6435"/><path d="M12 23C8.68629 23 6 20.7614 6 18C6 15.2386 8.68629 13 12 13"/><path d="M36 23C39.3137 23 42 20.7614 42 18C42 15.2386 39.3137 13 36 13"/><circle cx="20" cy="14" r="2"/><circle cx="28" cy="14" r="2"/>';
    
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

module.exports = Monkey;
