'use strict';

var React = require('react');

function Home(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40.2,16.4l-15-12c-0.8-0.6-1.8-0.6-2.4,0l-15,12c-0.4 0.4-0.8 1-0.8 1.6v24c0,1.2 0.8,2,2,2h10c-1.2,0-2-0.8-2-2v-13c0-1.2 0.8-2,2-2h10c1.2,0,2,0.8,2,2v13c0,1.2-0.8,2-2,2h10c1.2,0,2-0.8,2-2v-24c0-0.6-0.2-1.2-0.8-1.6Z" fill="__FILL_COLOR__"/>   <path d="M39,44H9c-1.2,0-2-0.8-2-2s0.8-2,2-2h30c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9 18V42H39V18L24 6L9 18Z"/><path d="M19 29V42H29V29H19Z"/><path d="M9 42H39"/>';
    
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

module.exports = Home;
