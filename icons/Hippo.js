'use strict';

var React = require('react');

function Hippo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,24.2v-5.2c0-3-1.6-5.4-4-6.8v-4.2c0-2.8-2.2-5-5-5s-5,2.2-5,5v3h-2v-3c0-2.8-2.2-5-5-5s-5,2.2-5,5v4.2c-2.4 1.4-4,4-4,6.8v5.2c-2.4 1.4-4,4-4,6.8v6c0,4.4,3.6,8,8,8h22c4.4,0,8-3.6,8-8v-6c0-3-1.6-5.6-4-6.8ZM28,17c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM20,17c1.2,0,2,0.8,2,2s-0.8,2-2,2-2-0.8-2-2,0.8-2,2-2ZM39,37c0,2.2-1.8,4-4,4H13c-2.2,0-4-1.8-4-4v-6c0-2.2 1.8-4,4-4h22c2.2,0,4,1.8,4,4v6Z" fill="__FILL_COLOR__"/>   <circle cx="17" cy="34" r="5" fill="__FILL_COLOR__"/>   <circle cx="31" cy="34" r="5" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="7" y="25" width="34" height="18" rx="6"/><circle cx="17" cy="34" r="3"/><circle cx="31" cy="34" r="3"/><path d="M11 19C11 15.6863 13.6863 13 17 13H31C34.3137 13 37 15.6863 37 19V25H11V19Z"/><circle cx="20" cy="19" r="2"/><circle cx="28" cy="19" r="2"/><path d="M18 5C19.6569 5 21 6.34315 21 8L21 13L15 13L15 8C15 6.34315 16.3431 5 18 5Z"/><path d="M30 5C31.6569 5 33 6.34315 33 8L33 13L27 13L27 8C27 6.34315 28.3431 5 30 5Z"/>';
    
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

module.exports = Hippo;
