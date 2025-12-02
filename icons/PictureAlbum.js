'use strict';

var React = require('react');

function PictureAlbum(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M42,12v27c0,1.6-1.4,3-3,3H12" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M34,4H8c-2.2,0-4,1.8-4,4v26c0,2.2 1.8,4,4,4h26c2.2,0,4-1.8,4-4V8c0-2.2-1.8-4-4-4ZM37.6,25.2c-0.4 0.6-1 0.8-1.6 0.8s-0.8,0-1.2-0.4l-6.8-5-3.2,2.6,2.6,2.2c0.8 0.8 0.8,2,0,2.8-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-9.6-8.8-7.6,6.8c-0.8 0.8-2,0.6-2.8,0-0.8-0.8-0.6-2,0-2.8l7.6-6.8c1.6-1.4,3.8-1.4,5.4,0l4.2,3.8,3.6-3c1.4-1.2,3.4-1.2,5,0l6.8,5c0.8 0.6 1,2,0.4,2.8Z" fill="__FILL_COLOR__"/>   <path d="M6,19v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M36,19v8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="30" height="30" rx="2"/><path d="M42 12V39C42 40.6569 40.6569 42 39 42H12"/><path d="M6 25L13.6562 18.1944C14.4204 17.5152 15.5738 17.5216 16.3303 18.2094L26 27"/><path d="M22 23L26.7849 19.0125C27.4971 18.4191 28.5237 18.3928 29.2653 18.949L36 24"/><path d="M6 19L6 27"/><path d="M36 19V27"/>';
    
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

module.exports = PictureAlbum;
