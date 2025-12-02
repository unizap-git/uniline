'use strict';

var React = require('react');

function MapRoad(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,2H7c-2.8,0-5,2.2-5,5v34c0,2.8,2.2,5,5,5h34c2.8,0,5-2.2,5-5V7c0-2.8-2.2-5-5-5ZM14,36.4c0,1-1 1.6-2,1.6s-0.2,0-0.4,0c-1,0-1.8-1.2-1.6-2.4l4-24c0-1 1.2-1.8,2.4-1.6 1,0,1.8 1.2 1.6,2.4l-4,24ZM26,36c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4ZM26,26c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4ZM26,16c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4ZM37.4,38c0,0-0.2,0-0.4,0-1,0-1.8-0.6-2-1.6l-4-24c0-1 0.6-2.2 1.6-2.4 1,0,2.2 0.6,2.4 1.6l4,24c0,1-0.6,2.2-1.6,2.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 4H7C5.34315 4 4 5.34315 4 7V41C4 42.6569 5.34315 44 7 44H41C42.6569 44 44 42.6569 44 41V7C44 5.34315 42.6569 4 41 4Z"/><path d="M33 12L37 36"/><path d="M16 12L12 36"/><path d="M24 12V16"/><path d="M24 22V26"/><path d="M24 32V36"/>';
    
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

module.exports = MapRoad;
