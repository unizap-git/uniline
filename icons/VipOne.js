'use strict';

var React = require('react');

function VipOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45,15l-8-8.6c-0.8-0.8-1.8-1.4-3-1.4H14c-1.2,0-2.2 0.4-3 1.4L3,15h0c-1.4 1.6-1.4,3.8,0,5.2l18.8,21.2c0.6 0.6 1.4 1,2.2 1s1.6-0.4,2.2-1l18.6-21.2c1.4-1.6 1.4-3.8,0-5.4ZM33.4,21.4l-8,9c-0.4 0.4-1 0.6-1.4 0.6s-1.2-0.2-1.4-0.6l-8-9c-0.8-0.8-0.6-2,0-2.8 0.8-0.8,2-0.6,2.8,0l6.6,7.4,6.6-7.4c0.8-0.8,2-1,2.8,0,0.8 0.8 1,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4.50326 16.3661L12.5158 7.67177C12.909 7.2452 13.4807 7 14.0821 7H33.9179C34.5193 7 35.091 7.2452 35.4842 7.67177L43.4967 16.3661C44.1809 17.1084 44.1659 18.2125 43.4618 18.9383L24.7499 40.1499C24.3518 40.6012 23.6482 40.6012 23.2501 40.1499L4.5382 18.9383C3.83415 18.2125 3.81915 17.1084 4.50326 16.3661Z"/><path d="M16 20L24 29L32 20"/>';
    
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

module.exports = VipOne;
