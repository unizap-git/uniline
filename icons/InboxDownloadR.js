'use strict';

var React = require('react');

function InboxDownloadR(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,36v-10" fill="none"/>   <g>     <path d="M16.8,30.2l1.4,2.8h11.6l1.4-2.8c0.4-0.6 1-1.2 1.8-1.2h11V9c0-2.8-2.2-5-5-5H9c-2.8,0-5,2.2-5,5v20h11c0.8,0,1.4 0.4 1.8 1.2ZM16.6,20.6c0.8-0.8,2-0.8,2.8,0l2.6,2.6v-11.2c0-1.2 0.8-2,2-2s2,0.8,2,2v11.2l2.6-2.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-6,6c0,0-0.4 0.4-0.6 0.4-0.2,0-0.6,0-0.8,0s-0.6,0-0.8,0c-0.2,0-0.4-0.2-0.6-0.4l-6-6c-0.8-0.8-0.8-2,0-2.8Z" fill="__FILL_COLOR__"/>     <path d="M32.8,35.8c-0.4 0.6-1 1.2-1.8 1.2h-14c-0.8,0-1.4-0.4-1.8-1.2l-1.4-2.8H4v6c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5v-6h-9.8l-1.4,2.8Z" fill="__FILL_COLOR__"/>   </g>   <path d="M6,36v-10" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5.8" y="5.8" width="36.4" height="36.4" rx="3" ry="3"/>   <path d="M5.8,31.3h10l1.8,3.6h12.7l1.8-3.6h10"/>   <path d="M42.2,36.1v-10.1"/>   <path d="M17.9,22l6.1,6.1,6.1-6.1"/>   <path d="M24,28V11.9"/>   <path d="M5.8,36.1v-10.1"/>';
    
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

module.exports = InboxDownloadR;
