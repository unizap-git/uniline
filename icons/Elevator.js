'use strict';

var React = require('react');

function Elevator(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M42,7v34M42,7H4h2v34M42,7h2M42,41h2M42,41H6M6,41h-2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,7v34" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M6,7v34h36V7H6ZM19.4,26.4l-3,3c0,0-0.4 0.4-0.6 0.4-0.2,0-0.6,0-0.8,0s-0.6,0-0.8,0c-0.2,0-0.4-0.2-0.6-0.4l-3-3c-0.8-0.8-0.8-2,0-2.8s1.6-0.8,2.4-0.2v-3.4c0-1.2 0.8-2,2-2s2,0.8,2,2v3.4c0.8-0.4 1.8-0.4,2.4 0.2s0.8,2,0,2.8ZM37.4,24.4c-0.4 0.4-1 0.6-1.4 0.6s-0.6,0-1-0.4v3.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3.4c-0.8 0.4-1.8 0.4-2.4-0.2s-0.8-2,0-2.8l3-3c0,0,0.4-0.4 0.6-0.4 0.4-0.2 1-0.2 1.6,0,0.2,0,0.4 0.2 0.6 0.4l3,3c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 41V7H6V41H42Z"/><path d="M42 7V41M42 7H4H6V41M42 7H44M42 41H44M42 41H6M6 41H4"/><path d="M24 7V41"/><path d="M33 20V28"/><path d="M30 23L33 20L36 23"/><path d="M15 28V20"/><path d="M12 25L15 28L18 25"/>';
    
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

module.exports = Elevator;
