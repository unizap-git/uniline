'use strict';

var React = require('react');

function Pills(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40.8,9.8c-2.2-2.6-5.2-4.2-8.4-4.4-3.4-0.2-6.6 0.8-9.2,2.8l-14.6,12.2c-5.2,4.4-6,12.4-1.6,17.6,2.2,2.6,5.2,4.2,8.4,4.4 0.4,0,0.8,0,1.2,0,3,0,5.8-1,8-3l14.6-12.2c2.6-2.2,4.2-5.2,4.4-8.4s-0.8-6.6-2.8-9.2ZM26.8,30.2c-0.4 0.4-0.8 0.4-1.2 0.4s-1.2-0.2-1.6-0.8l-5.8-6.8c-0.8-0.8-0.6-2.2 0.2-2.8 0.8-0.8,2.2-0.6,2.8 0.2l5.8,6.8c0.8 0.8 0.6,2.2-0.2,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M9.97315 22.0623L17.2506 15.9558L24.528 9.84929C28.9703 6.12177 35.5932 6.7012 39.3207 11.1435C43.0483 15.5858 42.4688 22.2087 38.0265 25.9362L30.7491 32.0427L23.4717 38.1492C19.0294 41.8767 12.4065 41.2973 8.67896 36.855C4.95144 32.4127 5.53087 25.7898 9.97315 22.0623Z"/><path d="M19.6885 21.8613L25.4261 28.6992"/>';
    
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

module.exports = Pills;
