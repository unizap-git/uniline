'use strict';

var React = require('react');

function Duck(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43.8,17.2c-0.4-0.6-1-1-1.8-1.2-0.8,0-1.4 0.4-1.8 1-3.6,6.2-7.8,7.2-10.6,7-3-0.2-5.2-2-5.6-2.8,0-0.4 0.4-0.6 1.2-1.2 1.2-0.8,3-2.2,3.8-5.6 1.2-5.8-2.2-10-6.2-11.6-4.8-1.8-9.8,0-12.4,4-2.4,3.4-4.6,4.6-5.6,4.2-0.8-0.2-1.6,0-2,0.4-0.6 0.6-0.8 1.4-0.6,2,0.2 0.8 0.8,2.8,7.8,7.2-3.4,4.4-3.6,5.2-3.8,5.4-3.2,6-2,10.2-0.4,12.6,3.4,5.4,11.4,7.4,16.8,7.4s1,0,1.6,0c11.6-1,16.8-6.2,19.2-10.2,3.6-6.2,2.6-14,0.4-18.6ZM15,12c0-1.2 0.8-2,2-2s2,0.8,2,2-0.8,2-2,2-2-0.8-2-2ZM36.2,34.6c-2.4,2-5,3-8,3s-1.2,0-1.6,0c-3.6-0.4-7.4-2.6-9.2-5.2-0.6-0.8-0.4-2.2 0.4-2.8 0.8-0.6,2.2-0.4,2.8 0.4 1 1.4,3.6,3.2,6.4,3.6,2.4 0.4,4.6-0.4,6.6-2,0.8-0.8,2.2-0.6,2.8 0.2 0.8 0.8 0.6,2.2-0.2,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12 7.99964C8.94774 12.5171 6.01307 13.8091 4 12.9992C4.54274 14.8333 8.44257 17.3755 10.9274 18.838C11.9978 19.4679 12.3095 20.9029 11.5649 21.897C10.2021 23.7164 8.31564 26.289 8 27.0001C0.954271 39.7887 16.482 44.6479 24 44.0001C46.1437 42.0918 45.3551 24.8027 42 18.0001C33.9477 31.9941 21.5186 23.9154 22 21C22.4814 18.0846 25.7922 18.6647 27 14C29.0131 4.76782 16.3737 0.398938 12 7.99964Z"/><path d="M19 31C21.5 34.5 29 38 35 33"/><circle cx="17" cy="12" r="2"/>';
    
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

module.exports = Duck;
