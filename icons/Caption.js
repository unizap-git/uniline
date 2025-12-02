'use strict';

var React = require('react');

function Caption(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4,12c0-2.2 1.8-4,4-4h32c2.2,0,4,1.8,4,4v24c0,2.2-1.8,4-4,4H8c-2.2,0-4-1.8-4-4V12ZM18,21.8c1-0.4,2-0.4,3,0,1 0.6,2.2 0.4,2.8-0.6 0.6-1 0.4-2.2-0.6-2.8h0c-3.2-2-7.6-1.2-9.6,2-2,3.2-1.2,7.6,2,9.6,2.2 1.4,5 1.4,7.2 0.2 1-0.6 1.4-1.8 0.8-2.8s-1.8-1.4-2.8-0.8c-1.4 0.8-3.2 0.2-4-1.2-0.8-1.4-0.2-3.2 1.2-4ZM30.2,21.8c1-0.4,2-0.4,3,0,1 0.6,2.2 0.4,2.8-0.6 0.6-1 0.4-2.2-0.6-2.8h0c-3.2-2-7.6-1.2-9.6,2-2,3.2-1.2,7.6,2,9.6,2.2 1.4,5 1.4,7.2 0.2 1-0.6 1.4-1.8 0.8-2.8s-1.8-1.4-2.8-0.8c-1.4 0.8-3.2 0.2-4-1.2-0.8-1.4-0.2-3.2 1.2-4Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M21.8,28.4c-2.3,1.3-5.1.5-6.4-1.8-1.3-2.3-.5-5.1,1.8-6.4,1.5-.8,3.4-.8,4.8.2M33.5,28.4c-2.3,1.3-5.1.5-6.4-1.8-1.3-2.3-.5-5.1,1.8-6.4,1.5-.8,3.4-.8,4.8.2M8.9,10.8h30.2c1,0,1.9.8,1.9,1.9v22.7c0,1-.8,1.9-1.9,1.9H8.9c-1,0-1.9-.8-1.9-1.9V12.7c0-1,.8-1.9,1.9-1.9Z"/>';
    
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

module.exports = Caption;
