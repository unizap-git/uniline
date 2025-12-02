'use strict';

var React = require('react');

function FolderOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16,3H6c-1.6,0-3 1.4-3,3v36c0,1.6 1.4,3,3,3h10c1.6,0,3-1.4,3-3V6c0-1.6-1.4-3-3-3ZM11,37c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM13,25c0,1.2-0.8,2-2,2s-2-0.8-2-2v-14c0-1.2 0.8-2,2-2s2,0.8,2,2v14Z" fill="__FILL_COLOR__"/>   <path d="M44.6,36.6l-7.6-29c-0.4-1.6-2-2.6-3.6-2.2l-10,2.6c-0.8,0-1.4 0.6-1.8 1.4s-0.6 1.6-0.4,2.2l7.4,29c0.4 1.4 1.6,2.2,3,2.2s0.4,0,0.8,0l10-2.6c0.8,0,1.4-0.6 1.8-1.4 0.4-0.6 0.6-1.6 0.4-2.2ZM31.6,26.4l-2.4-10c-0.2-1 0.4-2.2 1.4-2.4 1-0.2,2.2 0.4,2.4 1.4l2.4,10c0.2 1-0.4,2.2-1.4,2.4,0,0-0.4,0-0.4,0-0.8,0-1.8-0.6-2-1.6ZM35,34c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 6C5 5.44772 5.44772 5 6 5L16 5C16.5523 5 17 5.44772 17 6L17 42C17 42.5523 16.5523 43 16 43H6C5.44772 43 5 42.5523 5 42L5 6Z"/><circle cx="11" cy="34.9999" r="2"/><path d="M11 10.9999V24.9999"/><path d="M23.9775 9.75562L34.0372 7.24071C34.5701 7.10747 35.1107 7.42907 35.248 7.96097L42.7482 37.0244C42.887 37.562 42.5611 38.1097 42.0225 38.2444L31.9628 40.7593C31.4299 40.8925 30.8893 40.5709 30.752 40.039L23.2518 10.9756C23.113 10.438 23.4389 9.89029 23.9775 9.75562Z"/><circle cx="35" cy="32" r="2"/><path d="M31 16L33.5 26"/>';
    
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

module.exports = FolderOne;
