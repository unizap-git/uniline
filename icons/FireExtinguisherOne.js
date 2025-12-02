'use strict';

var React = require('react');

function FireExtinguisherOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,8c-5.6,0-10,4.4-10,10v24c0,2.2 1.8,4,4,4h12c2.2,0,4-1.8,4-4v-24c0-5.6-4.4-10-10-10ZM26,34c0,1.2-0.8,2-2,2s-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10Z" fill="__FILL_COLOR__"/>   <rect x="20" y="5" width="9" height="4" fill="__FILL_COLOR__"/>   <path d="M29,5l9-1v6l-9-1v-4Z" fill="__FILL_COLOR__"/>   <path d="M20,7c-3,0-7.6-0.4-10,2-2.4,2.4-2,5-2,9" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16 18C16 13.5817 19.5817 10 24 10C28.4183 10 32 13.5817 32 18V42C32 43.1046 31.1046 44 30 44H18C16.8954 44 16 43.1046 16 42V18Z"/><path d="M24 24V34"/><rect x="20" y="5" width="9" height="4"/><path d="M29 5L38 4V10L29 9V5Z"/><path d="M20 6.99981C17 6.99981 12.5 6.49981 10 8.99981C7.58343 11.4164 8.00004 13.9998 8.00004 17.9998"/>';
    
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

module.exports = FireExtinguisherOne;
