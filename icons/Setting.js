'use strict';

var React = require('react');

function Setting(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,19.2h-3.2c-0.4-1.4-1-2.6-1.6-3.8l2.2-2.2c0.4-0.4 0.6-0.8 0.6-1.4s-0.2-1-0.6-1.4l-3.8-3.8c-0.8-0.8-2-0.8-2.8,0l-2.2,2.2c-1.2-0.6-2.4-1.2-3.8-1.6v-3.2c0-1.2-0.8-2-2-2h-5.4c-1.2,0-2,0.8-2,2v3.2c-1.4 0.4-2.6 1-3.8 1.6l-2.2-2.2c-0.8-0.8-2-0.8-2.8,0l-3.8,3.8c-0.8 0.8-0.8,2,0,2.8l2.2,2.2c-0.6 1.2-1.2,2.4-1.6,3.8h-3.2c-1.2,0-2,0.8-2,2v5.4c0,1.2 0.8,2,2,2h3.2c0.4 1.4 1,2.6 1.6,3.8l-2.2,2.2c-0.8 0.8-0.8,2,0,2.8l3.8,3.8c0.4 0.4 0.8 0.6 1.4 0.6s1-0.2 1.4-0.6l2.2-2.2c1.2 0.6,2.4 1.2,3.8 1.6v3.2c0,1.2 0.8,2,2,2h5.4c1.2,0,2-0.8,2-2v-3.2c1.4-0.4,2.6-1,3.8-1.6l2.2,2.2c0.8 0.8,2,0.8,2.8,0l3.8-3.8c0.8-0.8 0.8-2,0-2.8l-2.2-2.2c0.6-1.2 1.2-2.4 1.6-3.8h3.2c1.2,0,2-0.8,2-2v-5.4c0-1.2-0.8-2-2-2ZM24,31c-3.8,0-7-3.2-7-7s3.2-7,7-7,7,3.2,7,7-3.2,7-7,7Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M36.686 15.171C37.9364 16.9643 38.8163 19.0352 39.2147 21.2727H44V26.7273H39.2147C38.8163 28.9648 37.9364 31.0357 36.686 32.829L40.0706 36.2137L36.2137 40.0706L32.829 36.686C31.0357 37.9364 28.9648 38.8163 26.7273 39.2147V44H21.2727V39.2147C19.0352 38.8163 16.9643 37.9364 15.171 36.686L11.7863 40.0706L7.92939 36.2137L11.314 32.829C10.0636 31.0357 9.18372 28.9648 8.78533 26.7273H4V21.2727H8.78533C9.18372 19.0352 10.0636 16.9643 11.314 15.171L7.92939 11.7863L11.7863 7.92939L15.171 11.314C16.9643 10.0636 19.0352 9.18372 21.2727 8.78533V4H26.7273V8.78533C28.9648 9.18372 31.0357 10.0636 32.829 11.314L36.2137 7.92939L40.0706 11.7863L36.686 15.171Z"/><path d="M24 29C26.7614 29 29 26.7614 29 24C29 21.2386 26.7614 19 24 19C21.2386 19 19 21.2386 19 24C19 26.7614 21.2386 29 24 29Z"/>';
    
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

module.exports = Setting;
