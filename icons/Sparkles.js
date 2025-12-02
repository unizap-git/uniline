'use strict';

var React = require('react');

function Sparkles(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M18,9c0.6,0,1.2 0.4 1.4 1l1.6,5.6c0.8,2.4,2.6,4.4,5.2,5.2l5.6 1.6c0.8 0.2 1.2 1 1 1.8,0,0.4-0.6 0.8-1 1l-5.6 1.6c-2.4 0.8-4.4,2.6-5.2,5.2l-1.6,5.6c-0.2 0.8-1 1.2-1.8 1-0.4,0-0.8-0.6-1-1l-1.6-5.6c-0.8-2.4-2.6-4.4-5.2-5.2l-5.6-1.6c-0.8-0.2-1.2-1-1-1.8,0-0.4 0.6-0.8 1-1l5.6-1.6c2.4-0.8,4.4-2.6,5.2-5.2l1.6-5.6c0-0.6 0.8-1 1.4-1ZM36,3c0.6,0,1.2 0.4 1.4 1.2l0.6,2c0.4 1.8,2,3.4,3.8,3.8l2,0.6c0.8,0,1.2 1 1 1.8,0,0.6-0.6 1-1 1l-2,0.6c-1.8 0.4-3.4,2-3.8,3.8l-0.6,2c0,0.8-1 1.2-1.8 1-0.6,0-1-0.6-1-1l-0.6-2c-0.4-1.8-2-3.4-3.8-3.8l-2-0.6c-0.8,0-1.2-1-1-1.8,0-0.6 0.6-1 1-1l2-0.6c1.8-0.4,3.4-2,3.8-3.8l0.6-2c0-0.6 0.8-1.2 1.4-1.2ZM33,30c0.6,0,1.2 0.4 1.4 1l0.8,2.4c0.2 0.8 1 1.6 1.8 1.8l2.4 0.8c0.8 0.2 1.2 1.2 1 1.8,0,0.4-0.4 0.8-1 1l-2.4 0.8c-0.8 0.2-1.6 1-1.8 1.8l-0.8,2.4c-0.2 0.8-1.2 1.2-1.8 1-0.4,0-0.8-0.4-1-1l-0.8-2.4c-0.2-0.8-1-1.6-1.8-1.8l-2.4-0.8c-0.8-0.2-1.2-1.2-1-1.8,0-0.4 0.4-0.8 1-1l2.4-0.8c0.8-0.2 1.6-1 1.8-1.8l0.8-2.4c0.2-0.6 0.8-1 1.4-1Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M19.9,31.4l-1.5,5.4-1.5-5.4c-.8-2.8-3-5-5.8-5.8l-5.4-1.5,5.4-1.5c2.8-.8,5-3,5.8-5.8l1.5-5.4,1.5,5.4c.8,2.8,3,5,5.8,5.8l5.4,1.5-5.4,1.5c-2.8.8-5,3-5.8,5.8h0ZM35.8,17.8l-.5,2-.5-2c-.6-2.3-2.4-4.1-4.6-4.6l-2-.5,2-.5c2.3-.6,4.1-2.4,4.6-4.6l.5-2,.5,2c.6,2.3,2.4,4.1,4.6,4.6l2,.5-2,.5c-2.3.6-4.1,2.4-4.6,4.6ZM33.2,40.2l-.7,2.2-.7-2.2c-.4-1.3-1.4-2.3-2.7-2.7l-2.2-.7,2.2-.7c1.3-.4,2.3-1.4,2.7-2.7l.7-2.2.7,2.2c.4,1.3,1.4,2.3,2.7,2.7l2.2.7-2.2.7c-1.3.4-2.3,1.4-2.7,2.7Z"/>';
    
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

module.exports = Sparkles;
