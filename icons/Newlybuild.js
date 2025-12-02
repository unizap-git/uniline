'use strict';

var React = require('react');

function Newlybuild(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M19,10v-3c0-1.2 0.8-2,2-2h20c1.2,0,2,0.8,2,2v22c0,1.2-0.8,2-2,2h-4" fill="none"/>   <path d="M27,16H7c-2.2,0-4,1.8-4,4v20c0,2.2 1.8,4,4,4h20c2.2,0,4-1.8,4-4v-20c0-2.2-1.8-4-4-4ZM22,32h-3v3c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h3v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3h3c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M19 10V7C19 5.89543 19.8954 5 21 5H41C42.1046 5 43 5.89543 43 7V29C43 30.1046 42.1046 31 41 31H37"/><rect x="5" y="18" width="24" height="24" rx="2"/><path d="M17 25V35"/><path d="M12 30H22"/>';
    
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

module.exports = Newlybuild;
