'use strict';

var React = require('react');

function Receive(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<rect x="11" y="7" width="8" height="10" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M19,17l6.4-9,12.4,9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M44.6,16.6c-0.8-1-2-1.6-3.2-1.6H6.6c-1.2,0-2.4 0.6-3.2 1.6s-1,2.2-0.8,3.4l5,21c0.4 1.8,2,3,3.8,3h24.8c1.8,0,3.4-1.2,3.8-3l5-21c0.2-1.2,0-2.4-0.8-3.4ZM23,27h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4.59202 19.4667C4.29018 18.2091 5.24343 17 6.53679 17H41.4632C42.7566 17 43.7098 18.2091 43.408 19.4667L38.368 40.4667C38.1522 41.366 37.348 42 36.4232 42H11.5768C10.652 42 9.84784 41.366 9.63202 40.4667L4.59202 19.4667Z"/><rect x="11" y="7" width="8" height="10"/><path d="M19 17L25.5 8L38 17"/><path d="M15 25H23"/>';
    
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

module.exports = Receive;
