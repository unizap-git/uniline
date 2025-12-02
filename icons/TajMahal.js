'use strict';

var React = require('react');

function TajMahal(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M16,28h-8c-1.2,0-2,0.8-2,2v14" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,28h8c1.2,0,2,0.8,2,2v14" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M20,24h8s5.2-5.6,4-9c-0.8-2.2-2.4-3.4-4-5-1.6-1.6-4-4-4-4,0,0-2.4,2.4-4,4-1.6 1.6-3.2,2.8-4,5-1.2,3.4,4,9,4,9Z" fill="__FILL_COLOR__" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,44h40" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M32,22h-16c-1.2,0-2,0.8-2,2v20c0,1.2 0.8,2,2,2h8c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2h8c1.2,0,2-0.8,2-2v-20c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   <path d="M24,4v3" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M10,24v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M38,24v4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M20,44h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16 28H8C6.89543 28 6 28.8954 6 30V44"/><path d="M32 28H40C41.1046 28 42 28.8954 42 30V44"/><path d="M19.9994 24H27.9994C27.9994 24 33.1652 18.3215 31.9994 15C31.2446 12.8494 29.5615 11.6597 27.9994 10C26.4373 8.34027 23.9994 6 23.9994 6C23.9994 6 21.5615 8.34027 19.9994 10C18.4373 11.6597 16.7542 12.8494 15.9994 15C14.8337 18.3215 19.9994 24 19.9994 24Z"/><path d="M4 44H44"/><path d="M16 24H24H32V44H16V24Z"/><path d="M24 34V44"/><path d="M24 4V7"/><path d="M10 24V28"/><path d="M38 24V28"/><path d="M20 44L28 44"/>';
    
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

module.exports = TajMahal;
