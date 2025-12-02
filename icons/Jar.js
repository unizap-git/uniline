'use strict';

var React = require('react');

function Jar(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M14 6c0-1.10456 0.89544-2 2-2h16c1.1046 0 2 0.89544 2 2v4h2c1.1046 0 2 0.89544 2 2 0 0.89908-0.5932 1.6596-1.4096 1.91144 1.2226 1.53424 2.633 3.6841 3.178 6.08856H22c-1.1046 0-2 0.8954-2 2v14c0 1.1046 0.8954 2 2 2h18v0.004C40 42.4242 36.4166 46 32 46H16c-4.4165 0-8-3.5758-8-7.996V22c0-3.19632 1.85624-6.1393 3.40966-8.08856C10.59324 13.65958 10 12.89908 10 12c0-1.10456 0.89544-2 2-2h2V6Z"/>   <path fill="__FILL_COLOR__" d="M40 34v-10h-16v10h16Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M31.6,12.1h-15.2M31.6,12.1s5.7,4.8,5.7,9.5M31.6,12.1v-5.7h-15.2v5.7M16.4,12.1s-5.7,4.8-5.7,9.5v15.2c0,3.2,2.6,5.7,5.7,5.7h15.2c3.2,0,5.7-2.6,5.7-5.7v-15.2M37.3,21.6h-15.2v13.3h15.2v-13.3ZM12.6,12.1h22.8"/>';
    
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

module.exports = Jar;
