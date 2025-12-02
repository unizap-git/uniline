'use strict';

var React = require('react');

function CodePullRequest(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M6,12c0-3.4,2.6-6,6-6s6,2.6,6,6c0,2.6-1.6,4.8-4,5.6v12.6c3.2 1.2,4.8,4.6,3.6,7.6-1.2,3.2-4.6,4.8-7.6,3.6-3.2-1.2-4.8-4.6-3.6-7.6 0.6-1.8,2-3,3.6-3.6v-12.6c-2.4-0.8-4-3.2-4-5.6ZM28.4,6.6c0.8 0.8 0.8,2,0,2.8l-0.6 0.6h2.2c4.4,0,8,3.6,8,8v12.4c3.2 1.2,4.8,4.6,3.6,7.6-1.2,3.2-4.6,4.8-7.6,3.6s-4.8-4.6-3.6-7.6c0.6-1.8,2-3,3.6-3.6v-12.4c0-2.2-1.8-4-4-4h-2.2l0.6 0.6c0.8 0.8 0.8,2,0,2.8-0.8 0.8-2,0.8-2.8,0l-4-4c-0.8-0.8-0.8-2,0-2.8l4-4c0.8-0.8,2-0.8,2.8,0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10.5,15v18M10.5,15c2.5,0,4.5-2,4.5-4.5s-2-4.5-4.5-4.5-4.5,2-4.5,4.5,2,4.5,4.5,4.5ZM10.5,33c-2.5,0-4.5,2-4.5,4.5s2,4.5,4.5,4.5,4.5-2,4.5-4.5-2-4.5-4.5-4.5ZM37.5,33c-2.5,0-4.5,2-4.5,4.5s2,4.5,4.5,4.5,4.5-2,4.5-4.5-2-4.5-4.5-4.5ZM37.5,33v-15.8c0-3.7-3-6.8-6.8-6.8h-6.8M27.4,6l-4.5,4.5,4.5,4.5"/>';
    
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

module.exports = CodePullRequest;
