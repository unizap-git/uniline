'use strict';

var React = require('react');

function Bullhorn(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M37,6.2c0.6 0.4 1 1 1 1.8v32c0,1.2-0.8,2-2,2-0.4,0-0.8,0-1.2-0.4l-10.8-7.8V14.2l10.8-7.8c0.6-0.4 1.4-0.4,2,0ZM44,24c0,3-1.6,5.6-4,7v-13.8c2.4 1.4,4,4,4,7ZM20,16h-12c-1.2,0-2,0.8-2,2v12c0,1.2 0.8,2,2,2h12v-16ZM20,34h-10v6c0,1.2 0.8,2,2,2h6c1.2,0,2-0.8,2-2v-6Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M21.3,17.1h-12.7c-1.2,0-2.1,1-2.1,2.1v8.5c0,1.2,1,2.1,2.1,2.1h12.7M21.3,17.1v12.7M21.3,17.1l11.5-8.2c1-.7,2.3-.5,3,.5.3.4.4.8.4,1.2v25.7c0,1.2-1,2.1-2.1,2.1-.4,0-.9-.1-1.2-.4l-11.5-8.2M36.2,29.8c3.5,0,6.4-2.9,6.4-6.4s-2.9-6.4-6.4-6.4M10.7,29.8h6.4v10.6h-6.4v-10.6Z"/>';
    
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

module.exports = Bullhorn;
