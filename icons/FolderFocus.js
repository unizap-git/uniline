'use strict';

var React = require('react');

function FolderFocus(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,10h-16l-4.4-5.2c-0.4-0.4-1-0.8-1.6-0.8H7c-2.2,0-4,1.8-4,4v32c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4V14c0-2.2-1.8-4-4-4ZM33,27l-3.2,2.8 0.8,4.2c0,0.8,0,1.6-0.8,2-0.6 0.4-1.4 0.6-2.2,0l-3.8-2.2-3.8,2.2c-0.4,0-0.6 0.2-1 0.2s-0.8,0-1.2-0.4c-0.6-0.4-1-1.2-0.8-2l0.8-4.2-3.2-2.8c-0.6-0.6-0.8-1.4-0.6-2,0.2-0.8 0.8-1.2 1.6-1.4l4.2-0.4 1.8-3.8c0.4-0.8 1-1.2 1.8-1.2s1.4 0.4 1.8 1.2l1.8,3.8,4.2 0.4c0.8,0,1.4 0.6 1.6 1.4 0.2 0.8,0,1.6-0.6,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 8C5 6.89543 5.89543 6 7 6H19L24 12H41C42.1046 12 43 12.8954 43 14V40C43 41.1046 42.1046 42 41 42H7C5.89543 42 5 41.1046 5 40V8Z"/><path d="M24 20L26.243 24.9128L31.6085 25.5279L27.6292 29.1792L28.7023 34.4721L24 31.816L19.2977 34.4721L20.3708 29.1792L16.3915 25.5279L21.757 24.9128L24 20Z"/>';
    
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

module.exports = FolderFocus;
