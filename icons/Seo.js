'use strict';

var React = require('react');

function Seo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42.4,6H5.6c-2,0-3.6 1.6-3.6,3.6v28.8c0,2,1.6,3.6,3.6,3.6h36.8c2,0,3.6-1.6,3.6-3.6V9.6c0-2-1.6-3.6-3.6-3.6ZM14.2,22.4c1.2 0.8,2.8,2,3,4.4,0,2.4-1.2,4.6-3.4,5.4-0.4,0-1 0.2-1.4 0.2-1.6,0-3-0.8-4-2.4-0.6-1-0.4-2.2 0.6-2.8 1-0.6,2.2-0.4,2.8 0.6 0.4 0.4 0.6 0.6 1 0.6 0.4,0,0.8-0.6 0.6-1.2,0-0.6-0.4-0.8-1.4-1.6-1.2-0.8-2.8-2-3-4.4-0.2-2.4 1.2-4.6,3.4-5.4,2-0.8,4.2,0,5.6,2,0.6 1 0.4,2.2-0.6,2.8s-2.2 0.4-2.8-0.6c-0.4-0.4-0.6-0.6-1-0.6-0.4,0-0.8 0.6-0.6 1.2,0,0.6 0.4 0.8 1.4 1.6ZM26,23c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2v2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2v-13c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2v3h2ZM40,28c0,2.8-2.2,5-5,5s-5-2.2-5-5v-7c0-2.8,2.2-5,5-5s5,2.2,5,5v7Z" fill="__FILL_COLOR__"/>   <path d="M35,20c-0.6,0-1 0.4-1 1v7c0,0.6 0.4 1 1 1s1-0.4 1-1v-7c0-0.6-0.4-1-1-1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="32" rx="1.63265"/><path d="M16 18.9479C14 15.9999 10.4978 17.9375 10.7489 20.9687C11 23.9999 15 23.9999 15.2498 27.0311C15.4997 30.0623 12 31.9999 10 29.0519"/><path d="M26 18H22V31H26"/><path d="M22 25H26"/><rect x="32" y="18" width="6" height="13" rx="3"/>';
    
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

module.exports = Seo;
