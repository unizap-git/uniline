'use strict';

var React = require('react');

function AlarmClock(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M24,5.6C12.8,5.6,3.6,14.8,3.6,26s9.2,20.4,20.4,20.4,20.4-9.2,20.4-20.4S35.2,5.6,24,5.6ZM33,35.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-7.8-7.8c-0.4-0.4-0.6-0.8-0.6-1.4v-11c0-1.2 0.8-2,2-2s2,0.8,2,2v10.2s7.2,7.2,7.2,7.2c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>   <path d="M4,9l7-5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M44,9l-7-5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M23.9998 44.3332C34.1251 44.3332 42.3332 36.1251 42.3332 25.9999C42.3332 15.8747 34.1251 7.66656 23.9998 7.66656C13.8746 7.66656 5.6665 15.8747 5.6665 25.9999C5.6665 36.1251 13.8746 44.3332 23.9998 44.3332Z"/><path d="M23.7594 15.3536L23.7582 26.3624L31.5305 34.1347"/><path d="M4 9.00001L11 4.00001"/><path d="M44 9.00001L37 4.00001"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = AlarmClock;
