'use strict';

var React = require('react');

function MugHot(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M22 6c0-1.10456-0.8954-2-2-2-1.10456 0-2 0.89544-2 2 0 0.71556-0.19744 1.01972-0.39656 1.23212-0.29664 0.31642-0.73508 0.57144-1.5446 1.00318l-0.09074 0.0483c-0.69026 0.36726-1.69678 0.90278-2.48966 1.74852C12.55256 11.01972 12 12.31556 12 14c0 1.10456 0.89544 2 2 2 1.10458 0 2-0.89544 2-2 0-0.71556 0.19746-1.01972 0.39658-1.23212 0.29664-0.31642 0.73508-0.57144 1.5446-1.00318l0.09072-0.0483c0.69028-0.36726 1.6968-0.90278 2.4897-1.74852C21.4474 8.98028 22 7.68444 22 6Zm10 0c0-1.10456-0.8954-2-2-2s-2 0.89544-2 2c0 0.71556-0.1974 1.01972-0.3966 1.23212-0.2966 0.31642-0.735 0.57144-1.5446 1.00318l-0.0906 0.0483c-0.6904 0.36726-1.6968 0.90278-2.4898 1.74852C22.5526 11.01972 22 12.31556 22 14c0 1.10456 0.8954 2 2 2s2-0.89544 2-2c0-0.71556 0.1974-1.01972 0.3966-1.23212 0.2966-0.31642 0.735-0.57144 1.5446-1.00318l0.0908-0.0483c0.6902-0.36726 1.6968-0.90278 2.4896-1.74852C31.4474 8.98028 32 7.68444 32 6Z"/>   <path fill="__FILL_COLOR__" fill-rule="evenodd" d="M10 20c-0.56504 0-1.10374 0.239-1.4829 0.658-0.37916 0.419-0.5634 0.9788-0.50716 1.541l1.2796 12.796C9.80074 40.107 14.1024 44 19.2399 44h1.5203c4.795 0 8.862-3.3914 9.7984-8H34c3.3138 0 6-2.6862 6-6s-2.6862-6-6-6h-2.19l0.18-1.801c0.0564-0.5622-0.128-1.122-0.507-1.541-0.3792-0.419-0.918-0.658-1.483-0.658H10Zm24 12h-2.99l0.4-4H34c1.1046 0 2 0.8954 2 2s-0.8954 2-2 2Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M30,26h4c2.2,0,4,1.8,4,4s-1.8,4-4,4h-5M20,6c0,4.8-6,3.2-6,8M30,6c0,4.8-6,3.2-6,8M10,22l1.3,12.8c.4,4.1,3.9,7.2,8,7.2h1.5c4.1,0,7.6-3.1,8-7.2l1.3-12.8H10Z"/>';
    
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

module.exports = MugHot;
