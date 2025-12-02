'use strict';

var React = require('react');

function Excel(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M8,15V6c0-1.2 0.8-2,2-2h28c1.2,0,2,0.8,2,2v36c0,1.2-0.8,2-2,2H10c-1.2,0-2-0.8-2-2v-9" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M31,15h3" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M28,23h6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M28,31h6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M22,13H4c-1.2,0-2,0.8-2,2v18c0,1.2 0.8,2,2,2h18c1.2,0,2-0.8,2-2V15c0-1.2-0.8-2-2-2ZM17.4,25.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-1.6-1.6-1.6 1.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l1.6-1.6-1.6-1.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l1.6 1.6 1.6-1.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-1.6 1.6 1.6 1.6Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 15V6C8 4.89543 8.89543 4 10 4H38C39.1046 4 40 4.89543 40 6V42C40 43.1046 39.1046 44 38 44H10C8.89543 44 8 43.1046 8 42V33"/><path d="M31 15H34"/><path d="M28 23H34"/><path d="M28 31H34"/><rect x="4" y="15" width="18" height="18"/><path d="M10 21L16 27"/><path d="M16 21L10 27"/>';
    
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

module.exports = Excel;
