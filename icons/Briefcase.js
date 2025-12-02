'use strict';

var React = require('react');

function Briefcase(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M20,4c-3.4,0-6,2.6-6,6v2h-4c-3.4,0-6,2.6-6,6v4.8l2.8 1.4h0s0,0,0,0h0.2c0.2 0.2 0.6 0.4 1 0.6 0.8 0.4,2.2 0.8,3.6 1.4,3.2 1,7.4,2,12.2,2s9-1,12.2-2c1.6-0.4,2.8-1,3.6-1.4 0.4,0,0.8-0.4 1.2-0.6h0s0,0,0,0l2.8-1.4v-4.8c0-3.4-2.6-6-6-6h-4v-2c0-3.4-2.6-6-6-6h-8ZM30,12v-2c0-1.2-0.8-2-2-2h-8c-1.2,0-2,0.8-2,2v2h12ZM42.8,27.8l1.2-0.6v10.8c0,3.4-2.6,6-6,6H10c-3.4,0-6-2.6-6-6v-10.8l1.2 0.6h0s0,0,0,0h0s0,0,0,0h0.4c0.2 0.2 0.6 0.4 1.2 0.6 1 0.4,2.4 1,4,1.4,3.4 1,8,2,13.4,2s10-1,13.4-2c1.4-0.4,2.8-0.8,4-1.4 0.4,0,1-0.4 1.4-0.6h0s0,0,0,0h0s0,0,0,0h0ZM24,20c-1.2,0-2,0.8-2,2s0.8,2,2,2h0c1.2,0,2-0.8,2-2s-0.8-2-2-2h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16,13.9h-6c-2.2,0-4,1.8-4,4v8M16,13.9h16.1M16,13.9v-4c0-2.2,1.8-4,4-4h8c2.2,0,4,1.8,4,4v4M32,13.9h6c2.2,0,4,1.8,4,4v8M42.1,26v12.1c0,2.2-1.8,4-4,4H9.9c-2.2,0-4-1.8-4-4v-12.1M42.1,26s-8,4-18.1,4-18.1-4-18.1-4M24,22h0"/>';
    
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

module.exports = Briefcase;
