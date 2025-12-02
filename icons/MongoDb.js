'use strict';

var React = require('react');

function MongoDb(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M14.6,23.6c0-8,4.2-12.8,7-16,1.4-1.6,2.4-2.6,2.4-3.6,0,0.8 1,2,2.4,3.6,2.8,3.2,7,8,7,16s-5.6,14-8.2,15.6l-0.6,4.8h-1.4l-0.6-4.8c-2.6-1.6-8.2-6.8-8.2-15.6ZM22.8,37l1.2-18.8 1.2,18.8-1.2 1.6-1.2-1.6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M22,9.1c1.3-1.5,2.2-2.4,2.2-3.3,0,.7.9,1.8,2.2,3.3,2.5,2.9,6.4,7.3,6.4,14.5s-5.1,12.7-7.4,14.2l-.5,4.4h-1.3l-.5-4.4s-17.8-13.8-.9-28.7ZM25.3,35.8l-1.1,1.5-1.1-1.5,1.1-14.9,1.1,14.9Z"/>';
    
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

module.exports = MongoDb;
