'use strict';

var React = require('react');

function Nutrition(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,17H4c-1.2,0-2,0.8-2,2,0,8.8,5.2,16.6,13.4,20,0,0.2 0.4 1.2 0.8,3.2,0,1 1 1.8,2,1.8h11.8c1,0,2-0.8,2-2,0-1.8 0.2-2.6 0.4-2.8,8.2-3.4,13.8-11.4,13.8-20.2s-0.8-2-2-2ZM19.6,32.2c-0.4 0.6-1 0.8-1.6 0.8s-0.8,0-1.2-0.4c-1-0.8-1.8-1.6-2.6-2.4-0.8-1-1.4-2.2-1.8-3.6-0.4-1 0.2-2.2 1.4-2.4 1-0.4,2.2 0.2,2.4 1.4 0.2 1 0.6 1.8 1.2,2.4 0.4 0.6 1 1.2 1.8 1.8 0.8 0.6 1,2,0.4,2.8Z" fill="__FILL_COLOR__"/>   <path d="M32.2,8c-1.2-0.8-2.6-1.2-4-1.6M22,6c-7.2 0.8-13,6-14.6,13M40.4,19c-0.6-2.8-2-5.4-3.8-7.4" fill="none" stroke-miterlimit="2"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M24 42C24.8653 42 26.8503 42 29.9551 42C30.0381 39.2631 30.4393 37.7582 31.1586 37.4852C38.6685 34.6357 44 27.434 44 19H4C4 27.2514 9.10319 34.3234 16.3568 37.2941C17.1151 37.6047 17.6815 39.1733 18.056 42C21.0857 42 23.067 42 24 42Z"/><path d="M14.4434 26.0225C14.803 27.2103 15.2786 28.191 15.8702 28.9646C16.4484 29.7209 17.1619 30.4223 18.0104 31.0688"/><path d="M32.2009 8.01759C30.9409 7.31418 29.5829 6.76784 28.1528 6.40474M22.0507 6C14.9273 6.8226 9.1442 12.0978 7.5 19M40.5 18.9965C39.8296 16.1847 38.4722 13.643 36.6172 11.5626"/>';
    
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

module.exports = Nutrition;
