'use strict';

var React = require('react');

function BottleTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M33,25h-7v11h7c1.2,0,2,0.8,2,2v-15c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M20,8h8c1.2,0,2,0.8,2,2v-6c0-1.2-0.8-2-2-2h-8c-1.2,0-2,0.8-2,2v6c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M30,12v-2c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v2c-3.2,2.2-5,5.8-5,9.6v20.4c0,2.2 1.8,4,4,4h14c2.2,0,4-1.8,4-4v-4c0,1.2-0.8,2-2,2h-9c-1.2,0-2-0.8-2-2v-15c0-1.2 0.8-2,2-2h9c1.2,0,2,0.8,2,2v-1.4c0-3.8-1.8-7.4-5-9.6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M33,42c-1.2,0-2-0.8-2-2v-19c0-1.2 0.8-2,2-2s2,0.8,2,2v19c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M20,14c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M28,14c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 21.5597C15 18.1105 16.8097 14.9142 19.7674 13.1395C19.9117 13.053 20 12.897 20 12.7288V4H28V12.7288C28 12.897 28.0883 13.053 28.2326 13.1395C31.1903 14.9142 33 18.1105 33 21.5597V42C33 43.1046 32.1046 44 31 44H17C15.8954 44 15 43.1046 15 42V21.5597Z"/><path d="M20 10L28 10"/><path d="M33 23H24V38H33"/><path d="M33 40V21"/><path d="M20 12V8"/><path d="M28 12V8"/>';
    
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

module.exports = BottleTwo;
