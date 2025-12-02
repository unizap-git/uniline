'use strict';

var React = require('react');

function Scoreboard(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M14,6v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,6v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <g>     <path d="M22,40V12c0-1.2 0.8-2,2-2H7c-2.8,0-5,2.2-5,5v22c0,2.8,2.2,5,5,5h17c-1.2,0-2-0.8-2-2ZM17,33c0,1.2-0.8,2-2,2s-2-0.8-2-2v-9l-1.4 1.4c-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8l4.8-5c0.6-0.6 1.4-0.8,2.2-0.4 0.8 0.4 1.2 1 1.2 1.8v14Z" fill="__FILL_COLOR__"/>     <path d="M33,26c0,2.4 0.6,4,1,4.8 0.4-0.6 1-2.2 1-4.8s-0.6-4-1-4.8c-0.4 0.6-1,2.2-1,4.8Z" fill="__FILL_COLOR__"/>     <path d="M41,10h-17c1.2,0,2,0.8,2,2v28c0,1.2-0.8,2-2,2h17c2.8,0,5-2.2,5-5V15c0-2.8-2.2-5-5-5ZM34,35c-3,0-5-3.8-5-9s2-9,5-9,5,3.8,5,9-2,9-5,9Z" fill="__FILL_COLOR__"/>   </g>   <path d="M21,12h6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M21,40h6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="12" width="40" height="28" rx="3"/><path d="M14 6V12"/><path d="M34 6V12"/><path d="M10.2266 24L15.0006 19.0166V33"/><path d="M24 12V40"/><ellipse cx="34" cy="26" rx="3" ry="7"/><path d="M21 12H27"/><path d="M21 40H27"/>';
    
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

module.exports = Scoreboard;
