'use strict';

var React = require('react');

function Gift(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M22,44v-24c0-1.2 0.8-2,2-2H7c-1.2,0-2,0.8-2,2v24c0,1.2 0.8,2,2,2h17c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M41,18h-17c1.2,0,2,0.8,2,2v24c0,1.2-0.8,2-2,2h17c1.2,0,2-0.8,2-2v-24c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M41,46H7c-1.2,0-2-0.8-2-2s0.8-2,2-2h34c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <rect x="4" y="12" width="40" height="8" fill="__FILL_COLOR__"/>   <path d="M16,4l8,8,8-8" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 44V20H7V44H41Z"/><path d="M24 44V20"/><path d="M41 44H7"/><rect x="4" y="12" width="40" height="8"/><path d="M16 4L24 12L32 4"/>';
    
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

module.exports = Gift;
