'use strict';

var React = require('react');

function InvalidFiles(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.6,13.2l-9-10.4c-0.4-0.4-1-0.6-1.6-0.6H8c-1.2,0-2,0.8-2,2v40c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2V14.4c0-0.4,0-1-0.4-1.4ZM24,37c-6.6,0-12-5.4-12-12s5.4-12,12-12,6,1.2,8.2,3.2c2.4,2.2,3.8,5.4,3.8,8.8,0,6.6-5.4,12-12,12Z" fill="__FILL_COLOR__"/>   <path d="M31,34c-0.6,0-1,0-1.4-0.6l-14-14c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l14,14c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6Z" fill="__FILL_COLOR__"/>   <path d="M24,37c-1.2,0-2-0.8-2-2s0.8-2,2-2c4.4,0,8-3.6,8-8s0.8-2,2-2,2,0.8,2,2c0,6.6-5.4,12-12,12ZM14,27c-1.2,0-2-0.8-2-2,0-6.6,5.4-12,12-12s2,0.8,2,2-0.8,2-2,2c-4.4,0-8,3.6-8,8s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 44V4H31L40 14.5V44H8Z"/><path d="M34 25C34 30.5228 29.5228 35 24 35C18.4772 35 14 30.5228 14 25C14 19.4772 18.4772 15 24 15C26.6582 15 29.0742 16.0372 30.8653 17.729C32.7955 19.5521 34 22.1354 34 25Z"/><path d="M17 18L31 32"/><path d="M34 25C34 30.5228 29.5228 35 24 35M14 25C14 19.4772 18.4772 15 24 15"/>';
    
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

module.exports = InvalidFiles;
