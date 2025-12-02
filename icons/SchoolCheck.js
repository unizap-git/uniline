'use strict';

var React = require('react');

function SchoolCheck(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M22.8,6.4c0.6-0.4 1.6-0.4,2.2,0l12,8c1 0.6 1.2 1.8 0.6,2.8-0.4 0.6-1 0.8-1.6 0.8-0.4,0-0.8,0-1-0.2,0,0,0,0,0,0l-2.8-2v17.2l-0.4-0.4c-2-2-5.2-2-7,0-2,2-2,5.2,0,7l2.4,2.4h-11V15.8l-2.8,2c-1 0.6-2.2 0.4-2.8-0.6-0.6-1-0.4-2.2 0.6-2.8,0,0,12-8,12-8ZM22,22c-1.2,0-2,0.8-2,2s0.8,2,2,2h4c1.2,0,2-0.8,2-2s-0.8-2-2-2h-4ZM20,18c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M42,27.4v-3.2c0-0.8-0.6-1.6-1.4-2l-4.6-1.2v7.8l0.4-0.4c1.4-1.4,3.8-1.8,5.6-1ZM12,21l-4.6 1.2c-0.8 0.2-1.4 1-1.4,2v15.8c0,1.2 0.8,2,2,2h4v-21Z" fill="__FILL_COLOR__"/>   <path d="M41.4,30.6c0.8 0.8 0.8,2,0,2.8l-8,8c-0.8 0.8-2,0.8-2.8,0l-4-4c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.6,2.6,6.6-6.6c0.8-0.8,2-0.8,2.8,0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15,42.3v-20.6l-9.2,2.6v18h9.2ZM15,42.3V11.8M15,42.3h6.9M33.3,21.7v-9.9M33.3,21.7l9.2,2.6v2M33.3,21.7v6.9M37.9,14.8l-13.7-9.2-13.7,9.2M21.9,17.1h4.6M21.9,24h4.6M28.7,37.7l4.6,4.6,9.2-9.2"/>';
    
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

module.exports = SchoolCheck;
