'use strict';

var React = require('react');

function Success(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43.2,24l1.8-5.6c0.2-0.8,0-1.8-0.8-2.2l-4.8-3.4-1.8-5.6c-0.2-0.8-1-1.4-2-1.4h-5.8s-4.8-3.4-4.8-3.4c-0.8-0.6-1.6-0.6-2.4,0l-4.8,3.4h-5.8s0,0,0,0c-0.8,0-1.6 0.6-2,1.4l-1.8,5.6-4.8,3.4c-0.8 0.6-1 1.4-0.8,2.2l1.8,5.6-1.8,5.6c-0.2 0.8,0,1.8 0.8,2.2l4.8,3.4 1.8,5.6c0.2 0.8 1 1.4,2,1.4h5.8s4.8,3.4,4.8,3.4c0.4 0.2 0.8 0.4 1.2 0.4s0.8,0,1.2-0.4l4.8-3.4h5.8s0,0,0,0c0.8,0,1.6-0.6,2-1.4l1.8-5.6,4.8-3.4c0.8-0.6 1-1.4 0.8-2.2l-1.8-5.6ZM33.4,20.4l-10,10c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-5-5c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l3.6,3.6,8.6-8.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 4L29.2533 7.83204L35.7557 7.81966L37.7533 14.0077L43.0211 17.8197L41 24L43.0211 30.1803L37.7533 33.9923L35.7557 40.1803L29.2533 40.168L24 44L18.7467 40.168L12.2443 40.1803L10.2467 33.9923L4.97887 30.1803L7 24L4.97887 17.8197L10.2467 14.0077L12.2443 7.81966L18.7467 7.83204L24 4Z"/><path d="M17 24L22 29L32 19"/>';
    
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

module.exports = Success;
