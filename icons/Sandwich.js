'use strict';

var React = require('react');

function Sandwich(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M42,32H6c-1.2,0-2-0.8-2-2v6c0,3.4,2.6,6,6,6h28c3.4,0,6-2.6,6-6v-6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M42,20H6c-1.2,0-2,0.8-2,2v8c0-1.2 0.8-2,2-2h36c1.2,0,2,0.8,2,2v-8c0-1.2-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M6,36c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2v8c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M42,26v8" fill="none"/>   <path d="M6,22h36c0-2-11.8-10.6-18-14.6-6.2-4-11.2 1.6-15.4,6.6-3.2,4-2.6,6-2.6,8Z" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 36V22H6V36C6 38.2091 7.79086 40 10 40H38C40.2091 40 42 38.2091 42 36Z"/><path d="M6 30H42"/><path d="M6 26V34"/><path d="M42 26V34"/><path d="M6.06657 22H42C42 19.9844 30.1933 11.4184 24.0333 7.38735C17.8733 3.35628 12.7399 8.89906 8.6332 13.9379C5.34786 17.969 6.06659 19.9845 6.06657 22Z"/>';
    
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

module.exports = Sandwich;
