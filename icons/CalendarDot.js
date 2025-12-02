'use strict';

var React = require('react');

function CalendarDot(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<line x1="44" y1="11" x2="44" y2="23" fill="none"/>   <g>     <path d="M44,16H4c-1.2,0-2-0.8-2-2v28c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V14c0,1.2-0.8,2-2,2ZM16,38h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM16,31h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM16,24h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM26,38h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM26,31h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM26,24h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,38h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,31h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,24h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,2H6c-2.2,0-4,1.8-4,4v8c0-1.2 0.8-2,2-2h40c1.2,0,2,0.8,2,2V6c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>   </g>   <line x1="4" y1="11" x2="4" y2="23" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="4" width="40" height="40" rx="2"/><path d="M4 14H44"/><line x1="44" y1="11" x2="44" y2="23"/><path d="M12 22H16"/><path d="M22 22H26"/><path d="M32 22H36"/><path d="M12 29H16"/><path d="M22 29H26"/><path d="M32 29H36"/><path d="M12 36H16"/><path d="M22 36H26"/><path d="M32 36H36"/><line x1="4" y1="11" x2="4" y2="23"/>';
    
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

module.exports = CalendarDot;
