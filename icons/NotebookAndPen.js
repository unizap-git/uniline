'use strict';

var React = require('react');

function NotebookAndPen(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M10,42V6c0-1.2 0.8-2,2-2H4c-1.2,0-2,0.8-2,2v36c0,1.2 0.8,2,2,2h8c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M30,4H12c1.2,0,2,0.8,2,2v36c0,1.2-0.8,2-2,2h18c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   </g>   <g>     <path d="M44,14h-8c-1.2,0-2-0.8-2-2v26c0,0.6 0.2 1 0.6 1.4l4,4c0.4 0.4 1 0.6 1.4 0.6s1,0,1.4-0.6l4-4c0.4-0.4 0.6-0.8 0.6-1.4V12c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M44,4h-8c-1.2,0-2,0.8-2,2v6c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v-6c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M30,6H4" fill="none"/>   <path d="M30,42H4" fill="none"/>   <path d="M36,6v16" fill="none"/>   <path d="M44,6v16" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 6V42H30V6H4Z"/><path d="M12 42V6"/><path d="M44 6H36V38L40 42L44 38V6Z"/><path d="M36 12H44"/><path d="M30 6H4"/><path d="M30 42H4"/><path d="M36 6V22"/><path d="M44 6V22"/>';
    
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

module.exports = NotebookAndPen;
