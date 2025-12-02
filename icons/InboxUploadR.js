'use strict';

var React = require('react');

function InboxUploadR(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,36v-10" fill="none"/>   <g>     <path d="M16.8,30.2l1.4,2.8h11.6l1.4-2.8c0.4-0.6 1-1.2 1.8-1.2h11V9c0-2.8-2.2-5-5-5H9c-2.8,0-5,2.2-5,5v20h11c0.8,0,1.4 0.4 1.8 1.2ZM16.6,16.6l6-6c0,0,0.4-0.4 0.6-0.4 0.4-0.2 1-0.2 1.6,0,0.2,0,0.4 0.2 0.6 0.4l6,6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-2.6-2.6v11.2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-11.2l-2.6,2.6c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8Z" fill="__FILL_COLOR__"/>     <path d="M32.8,35.8c-0.4 0.6-1 1.2-1.8 1.2h-14c-0.8,0-1.4-0.4-1.8-1.2l-1.4-2.8H4v6c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5v-6h-9.8l-1.4,2.8Z" fill="__FILL_COLOR__"/>   </g>   <path d="M6,36v-10" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5.9" y="5.9" width="36.1" height="36.1" rx="3" ry="3"/>   <path d="M5.9,31.2h9.9l1.8,3.6h12.6l1.8-3.6h9.9"/>   <path d="M42.1,36v-10"/>   <path d="M18,18l6-6,6,6"/>   <path d="M24,12v16.1"/>   <path d="M5.9,36v-10"/>';
    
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

module.exports = InboxUploadR;
