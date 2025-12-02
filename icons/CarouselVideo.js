'use strict';

var React = require('react');

function CarouselVideo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<rect x="4" y="11" width="7" height="26" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <rect x="37" y="11" width="7" height="26" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M37,5H11c-1.2,0-2,0.8-2,2v34c0,1.2 0.8,2,2,2h26c1.2,0,2-0.8,2-2V7c0-1.2-0.8-2-2-2ZM29.2,25.6l-6,4c-0.4 0.2-0.8 0.4-1.2 0.4s-0.6,0-1-0.2c-0.6-0.4-1-1-1-1.8v-8c0-0.8 0.4-1.4 1-1.8 0.6-0.4 1.4-0.4,2,0l6,4c0.6 0.4 0.8 1 0.8 1.6s-0.4 1.2-0.8 1.6Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="11" y="7" width="26" height="34"/><rect x="4" y="11" width="7" height="26"/><rect x="37" y="11" width="7" height="26"/><path d="M22 20L28 24L22 28V20Z"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = CarouselVideo;
