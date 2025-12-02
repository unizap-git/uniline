'use strict';

var React = require('react');

function Rss(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M38,2H10c-2.2,0-4,1.8-4,4v38c0,0.6 0.4 1.4 1 1.8 0.6 0.4 1.4 0.4,2,0l15-7.8,15,7.8c0.2,0,0.6 0.2 1 0.2s0.8,0,1-0.2c0.6-0.4 1-1 1-1.8V6c0-2.2-1.8-4-4-4ZM30,22h-4v4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4h-4c-1.2,0-2-0.8-2-2s0.8-2,2-2h4v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4h4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 44L8 6C8 4.89543 8.89543 4 10 4H38C39.1046 4 40 4.89543 40 6V44L24 35.7273L8 44Z"/><path d="M23.9497 13.9497L23.9497 25.9497"/><path d="M17.9497 19.9497L29.9497 19.9497"/>';
    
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

module.exports = Rss;
