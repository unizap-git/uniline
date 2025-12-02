'use strict';

var React = require('react');

function BriefcaseRound(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15,10.4c0-3.4,2.6-6,6-6h6c3.4,0,6,2.6,6,6v0.4c1.8,0,3.8 0.4,5.6 0.6,3 0.4,5,3,5,5.8v6c0,2.4-1.4,4.8-3.8,5.6-5 1.6-10.4,2.6-15.6,2.6-5.4,0-10.8-0.8-15.6-2.6-2.4-0.8-3.8-3-3.8-5.6v-6c0-2.8,2-5.4,5-5.8 1.8-0.2,3.6-0.4,5.6-0.6v-0.4ZM30,10.4h0c-4,0-8,0-12,0h0c0-1.8 1.4-3.2,3-3.2h6c1.6,0,3 1.4,3,3ZM24,27c0.8,0,1.6-0.6 1.6-1.6s-0.6-1.6-1.6-1.6-1.6 0.6-1.6 1.6 0.6 1.6 1.6 1.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M6,36.8v-5.6c0.4 0.2 1 0.4 1.4 0.6,5.4 1.8,11,2.6,16.6,2.6,5.8,0,11.4-1,16.6-2.6 0.6,0,1-0.4 1.4-0.6v5.6c0,3-2,5.4-5,5.8-4.2 0.6-8.6 0.8-13 0.8-4.4,0-8.6-0.2-13-0.8-3-0.4-5-3-5-5.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M40.5,28.3v8.5c0,2.2-1.6,4.1-3.7,4.4-4.2.6-8.4.8-12.8.8s-8.6-.3-12.8-.8c-2.2-.3-3.7-2.2-3.7-4.4v-8.5M40.5,28.3c1-.8,1.5-2.1,1.5-3.3v-7.6c0-2.2-1.5-4-3.7-4.4-2.3-.3-4.5-.6-6.8-.8M40.5,28.3c-.4.3-.8.6-1.3.8-4.9,1.6-10,2.4-15.2,2.4-5.3,0-10.4-.9-15.2-2.4-.5-.2-1-.4-1.3-.8M7.5,28.3c-1-.8-1.5-2.1-1.5-3.3v-7.6c0-2.2,1.5-4,3.7-4.4,2.3-.3,4.5-.6,6.8-.8M31.5,12.3v-1.8c0-2.5-2-4.5-4.5-4.5h-6c-2.5,0-4.5,2-4.5,4.5v1.8M31.5,12.3c-5-.4-10-.4-15,0M24,25.5h0s0,0,0,0h0Z"/>';
    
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

module.exports = BriefcaseRound;
