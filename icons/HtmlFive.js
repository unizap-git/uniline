'use strict';

var React = require('react');

function HtmlFive(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M40.8,4.4c-0.8-0.8-1.8-1.4-3-1.4H10.2c-1.2,0-2.2 0.4-3 1.4-0.8 0.8-1.2,2-1,3l2.6,28.6c0,1.4 1,2.6,2.4,3.2l11.2,5.2c0.6 0.2 1.2 0.4 1.6 0.4s1.2,0,1.6-0.4l11.2-5.2c1.2-0.6,2.2-1.8,2.4-3.2l2.6-28.6c0-1.2-0.2-2.2-1-3ZM32,14h-13.8l0.6,5h12.2c0.6,0,1 0.2 1.4 0.6s0.6 1 0.6 1.6l-1,11c0,0.6-0.4 1.2-1 1.6l-6,3c-0.2,0-0.6 0.2-0.8 0.2s-0.6,0-0.8-0.2l-6-3c-0.6-0.4-1-1-1-1.6l-0.4-5c0-1 0.6-2,1.8-2.2 1,0,2,0.6,2.2 1.8l0.4,4,4.2,2,4.2-2,0.8-7.8h-11.8c-1,0-1.8-0.8-2-1.8l-1-9c0-0.6,0-1.2 0.4-1.6 0.4-0.4 1-0.6 1.4-0.6h16c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M37.8037 5H10.1963C9.01796 5 8.09502 6.01352 8.205 7.18668L10.8925 35.8534C10.959 36.5632 11.3984 37.1839 12.0457 37.4826L23.1619 42.6132C23.6937 42.8586 24.3063 42.8586 24.8381 42.6132L35.9543 37.4826C36.6016 37.1839 37.041 36.5632 37.1075 35.8534L39.795 7.18668C39.905 6.01352 38.982 5 37.8037 5Z"/><path d="M32 12H16L17 21H31L30 32L24 35L18 32L17.5 27"/>';
    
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

module.exports = HtmlFive;
