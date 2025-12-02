'use strict';

var React = require('react');

function StorageCardTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<rect x="8" y="4" width="32" height="40" rx="2" ry="2" fill="none" stroke="__STROKE_COLOR__" stroke-miterlimit="2" stroke-width="4"/>   <path d="M14,4v10h20V4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M34,22H14c-1.2,0-2,0.8-2,2v8c0-1.2 0.8-2,2-2h20c1.2,0,2,0.8,2,2v-8c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>     <path d="M34,34H14c-1.2,0-2-0.8-2-2v12c0,1.2 0.8,2,2,2h20c1.2,0,2-0.8,2-2v-12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M34,29v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M14,29v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="8" y="4" width="32" height="40" rx="2"/><path d="M14 4V14H34V4"/><rect x="14" y="24" width="20" height="20"/><path d="M14 32H34"/><path d="M34 29L34 35"/><path d="M14 29L14 35"/>';
    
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

module.exports = StorageCardTwo;
