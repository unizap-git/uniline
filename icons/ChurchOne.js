'use strict';

var React = require('react');

function ChurchOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M24,4v12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M20,8h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M15,28h-6c-1.2,0-2,0.8-2,2v14" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M33,28h6c1.2,0,2,0.8,2,2v14" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,44h40" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M34.4,21.6l-9-8c-0.8-0.6-2-0.6-2.6,0l-9,8c-0.4 0.4-0.6 1-0.6 1.4v21c0,1.2 0.8,2,2,2h9c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2h9c1.2,0,2-0.8,2-2v-21c0-0.6-0.2-1.2-0.6-1.4Z" fill="__FILL_COLOR__"/>   <path d="M20,44h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 4V16"/><path d="M20 8L28 8"/><path d="M15 28H9C7.89543 28 7 28.8954 7 30V44"/><path d="M33 28H39C40.1046 28 41 28.8954 41 30V44"/><path d="M4 44L44 44"/><path d="M15 23L24 15L33 23V44H15V23Z"/><path d="M24 34V44"/><path d="M20 44L28 44"/>';
    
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

module.exports = ChurchOne;
