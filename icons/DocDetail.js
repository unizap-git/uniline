'use strict';

var React = require('react');

function DocDetail(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="19" y="14" width="10" height="6" fill="__FILL_COLOR__"/>   <path d="M39,2H11c-2.2,0-4,1.8-4,4v36c0,2.2 1.8,4,4,4h28c2.2,0,4-1.8,4-4V6c0-2.2-1.8-4-4-4ZM24,38h-7c-1.2,0-2-0.8-2-2s0.8-2,2-2h7c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM31,32h-14c-1.2,0-2-0.8-2-2s0.8-2,2-2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM33,22c0,1.2-0.8,2-2,2h-14c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2h14c1.2,0,2,0.8,2,2v10Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M39 4H11C9.89543 4 9 4.89543 9 6V42C9 43.1046 9.89543 44 11 44H39C40.1046 44 41 43.1046 41 42V6C41 4.89543 40.1046 4 39 4Z"/><path d="M17 30L31 30"/><path d="M17 36H24"/><rect x="17" y="12" width="14" height="10"/>';
    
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

module.exports = DocDetail;
