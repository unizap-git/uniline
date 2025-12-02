'use strict';

var React = require('react');

function Rabbit(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M37.4,22.2c1.4-3.8,3.4-11.2,2-16.8,0,0,0,0,0-0.2-0.4-1.2-1.4-2.4-2.8-2.8-1-0.4-2.4-0.6-4.4 0.2-0.8 0.4-2,1.4-2.8,3-1,2.2-0.4,8.6 0.2,13-1.8-0.4-3.8-0.6-5.8-0.6s-3.8 0.2-5.6 0.6c0.6-5.2 1-11,0-13-0.6-1.6-1.8-2.6-2.8-3-2-0.8-3.6-0.6-4.4-0.2-1.2 0.6-2.2 1.6-2.8,2.8,0,0,0,0,0,0.2-1.4,5.4 0.6,13,2,16.6-3.4,2.6-5.6,6-5.6,9.8,0,7.8,8.6,14,19,14s19-6.2,19-14-2.2-7.4-5.6-9.8ZM14.2,20s0,0,0,0c-1.4-3.8-2.8-9.6-1.8-13.6,0,0,0.2-0.4 0.4-0.4 0.4,0,1,0,1.2,0,0,0,0.4 0.2 0.6 0.8,0,0,0,0,0,0,0.4 1.2,0,7.4-0.6,12.8ZM18,31.4c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM24,37.4c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM30,31.4c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM34,20c0,0,0-0.2,0-0.4-0.8-5-1.2-11.2-0.8-12.4,0,0,0,0,0-0.2 0.2-0.6 0.6-0.8 0.6-0.8h0c0.4,0,1-0.4 1.2,0,0.2,0,0.4 0.4 0.4 0.4 1,4-0.4,9.8-1.6,13.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<ellipse cx="24" cy="32" rx="17" ry="12"/><circle cx="18" cy="29.4121" r="2"/><circle cx="24" cy="35.4121" r="2"/><circle cx="30" cy="29.4121" r="2"/><path d="M12.6672 22C11.3521 18.8333 9.06034 11.1127 10.413 5.91273C10.7887 4.91273 12.2164 3.21273 14.9217 4.41273C15.2974 4.57935 16.1616 5.2126 16.6125 6.4126C17.7397 8.4126 16.0489 21 16.0489 21"/><path d="M35.3871 22C36.7025 18.8333 38.9324 11.1127 37.5793 5.91273C37.2035 4.91273 35.7754 3.21273 33.0693 4.41273C32.6935 4.57935 31.8291 5.2126 31.378 6.4126C30.2505 8.4126 32.0044 20 32.0044 20"/>';
    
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

module.exports = Rabbit;
