'use strict';

var React = require('react');

function BottleOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M21,8h6c1.2,0,2,0.8,2,2v-6c0-1.2-0.8-2-2-2h-6c-1.2,0-2,0.8-2,2v6c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>     <path d="M32.8,23.4l-3.6-4.8c0,0-0.2-0.4-0.2-0.6v-8c0,1.2-0.8,2-2,2h-6c-1.2,0-2-0.8-2-2v8c0,0.2,0,0.4,0,0.6l-3.6,4.8c-1.4 1.8-2.2,4.2-2.2,6.6v12c0,2.2 1.8,4,4,4h14c2.2,0,4-1.8,4-4v-12c0-2.4-0.8-4.8-2.2-6.6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M21,14c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M27,14c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 30C15 28.0527 15.6316 26.1579 16.8 24.6L20.4 19.8C20.7895 19.2807 21 18.6491 21 18V4H27V18C27 18.6491 27.2105 19.2807 27.6 19.8L31.2 24.6C32.3684 26.1579 33 28.0527 33 30V42C33 43.1046 32.1046 44 31 44H17C15.8954 44 15 43.1046 15 42V30Z"/><path d="M21 10L27 10"/><path d="M21 12V8"/><path d="M27 12V8"/>';
    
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

module.exports = BottleOne;
