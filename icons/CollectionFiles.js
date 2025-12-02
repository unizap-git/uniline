'use strict';

var React = require('react');

function CollectionFiles(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.6,13.2l-9-10.4c-0.4-0.4-1-0.6-1.6-0.6H8c-1.2,0-2,0.8-2,2v40c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2V14.4c0-0.4,0-1-0.4-1.4ZM35.8,24l-4.6,4.2 1.2,6.2c0,0.8,0,1.6-0.8,2-0.4 0.2-0.8 0.4-1.2 0.4s-0.6,0-1-0.2l-5.4-3-5.4,3c-0.6 0.4-1.6 0.4-2.2,0-0.6-0.4-1-1.2-0.8-2l1.2-6.2-4.6-4.2c-0.6-0.6-0.8-1.4-0.6-2,0.2-0.8 0.8-1.2 1.6-1.4l6.2-0.8,2.6-5.8c0.4-0.8 1-1.2 1.8-1.2s1.4 0.4 1.8 1.2l2.6,5.8,6.2 0.8c0.8,0,1.4 0.6 1.6 1.4s0,1.6-0.6,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 44V4H31L40 14.5V44H8Z"/><path d="M24 15L27.0841 21.7551L34.4616 22.6008L28.9902 27.6214L30.4656 34.8992L24 31.247L17.5344 34.8992L19.0098 27.6214L13.5384 22.6008L20.9159 21.7551L24 15Z"/>';
    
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

module.exports = CollectionFiles;
