'use strict';

var React = require('react');

function GolfCourse(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,11c-6.2,0-11,2.6-11,6s4.8,6,11,6,11-2.6,11-6-4.8-6-11-6ZM16,19c-1.1,0-2-.9-2-2s.9-2,2-2,2,.9,2,2-.9,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M12,4.5l-5.5-2.5v5l5.5-2.5Z" fill="__FILL_COLOR__"/>   <path d="M6.5,17V7M6.5,7V2l5.5,2.5-5.5,2.5Z" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<ellipse cx="24" cy="34" rx="20" ry="10"/><circle cx="32" cy="34" r="2"/><path d="M24 9L13 4V14L24 9Z"/><path d="M13 34V14M13 14V4L24 9L13 14Z"/>';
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

module.exports = GolfCourse;
