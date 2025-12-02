'use strict';

var React = require('react');

function HdmiConnector(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,46c-3.2,0-6.4-0.6-9.4-2-1-0.4-1.4-1.6-1-2.6 0.4-1 1.6-1.4,2.6-1,4.8,2.2,10.4,2.2,15.2,0,1-0.4,2.2,0,2.6 1 0.4 1,0,2.2-1,2.6-3 1.4-6,2-9.4,2Z" fill="__FILL_COLOR__"/>   <path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM24,8c1.6,0,3 1.4,3,3s-1.4,3-3,3-3-1.4-3-3 1.4-3,3-3ZM11,26c-1.6,0-3-1.4-3-3s1.4-3,3-3,3 1.4,3,3-1.4,3-3,3ZM12,15c0-1.6 1.4-3,3-3s3 1.4,3,3-1.4,3-3,3-3-1.4-3-3ZM29,45c-1.2,0-2-0.8-2-2,0-1.6-1.4-3-3-3s-3 1.4-3,3-0.8,2-2,2-2-0.8-2-2c0-3.8,3.2-7,7-7s7,3.2,7,7-0.8,2-2,2ZM30,15c0-1.6 1.4-3,3-3s3 1.4,3,3-1.4,3-3,3-3-1.4-3-3ZM37,26c-1.6,0-3-1.4-3-3s1.4-3,3-3,3 1.4,3,3-1.4,3-3,3Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="20"/><path d="M29 43C29 40.2386 26.7614 38 24 38C21.2386 38 19 40.2386 19 43"/><path d="M15.5 42.1091C18.0797 43.3221 20.9607 44 24 44C27.0393 44 29.9203 43.3221 32.5 42.1091"/><circle cx="15" cy="15" r="3"/><circle cx="11" cy="23" r="3"/><circle cx="24" cy="11" r="3"/><circle cx="33" cy="15" r="3"/><circle cx="37" cy="23" r="3"/>';
    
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

module.exports = HdmiConnector;
