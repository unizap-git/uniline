'use strict';

var React = require('react');

function Cookie(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M24.0424 4.75082c0.4138 0.59962 0.4688 1.3768 0.1436 2.0287-0.167 0.33456-0.2572 0.99292-0.1732 1.63678 0.069 0.52886 0.305 1.0369 0.7128 1.4447 0.7596 0.75948 1.8892 0.93244 2.8172 0.50732 1.0044-0.46 2.1914-0.0188 2.6512 0.98544 0.0716 0.15594 0.1212 0.3163 0.1504 0.47766 0.1444 0.7377-0.1352 1.5263-0.782 1.99948-0.134 0.09802-0.263 0.20818-0.3858 0.33094-1.2754 1.27538-1.2754 3.34316 0 4.61854 1.2754 1.27542 3.3432 1.27542 4.6186 0 0.2208-0.22092 0.4016-0.46296 0.5442-0.71836 0.5298-0.94832 1.7196-1.30046 2.6802-0.7932 0.9604 0.50726 1.3404 1.68844 0.856 2.66062-0.2136 0.42856-0.2918 0.91236-0.2302 1.38416 0.066 0.5062 0.292 0.9924 0.6824 1.383 0.53 0.53 1.244 0.7612 1.9418 0.6904 0.0946-0.0096 0.19-0.0124 0.285-0.0086 0.222 0.0094 1.0504-0.0142 1.5068-0.0316 0.573-0.0216 1.1278 0.2036 1.5234 0.6186 0.3956 0.415 0.5942 0.9798 0.5452 1.5512-0.389 4.5294-2.3184 8.956-5.7842 12.4218-7.8106 7.8106-20.47384 7.8106-28.28432 0-7.81048-7.8104-7.81048-20.47372 0-28.2842C13.454 6.26168 17.76724 4.34112 22.1966 3.89674c0.7248-0.07272 1.432 0.25446 1.8458 0.85408ZM17.3139 16.82996c-1.10458 0-2 0.89542-2 2 0 1.10456 0.89542 2.00004 2 2.00004h0.02c1.10456 0 2-0.89548 2-2.00004 0-1.10458-0.89544-2-2-2h-0.02ZM14.54212 24c-1.10458 0-2 0.8956-2 2 0 1.1046 0.89542 2 2 2h0.02c1.10456 0 2-0.8954 2-2 0-1.1044-0.89544-2-2-2h-0.02Zm15.37488 3.8314c-1.1046 0-2 0.8954-2 2s0.8954 2 2 2h0.02c1.1046 0 2-0.8954 2-2s-0.8954-2-2-2h-0.02ZM22 32c-1.1046 0-2.00008 0.8956-2.00008 2 0 1.1046 0.89548 2 2.00008 2h0.02c1.1046 0 2-0.8954 2-2 0-1.1044-0.8954-2-2-2H22Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17.2,18.9h0M14.4,26.1h0M29.9,30h0M21.9,34.1h0M28.3,12.2c-1.7.8-3.7.5-5.1-.9-.7-.7-1.2-1.7-1.3-2.6-.1-.9,0-2,.4-2.8-4,.4-7.9,2.1-11,5.2-7.1,7.1-7.1,18.6,0,25.6,7.1,7.1,18.6,7.1,25.6,0,3.1-3.1,4.9-7.2,5.2-11.3-.4,0-1.4,0-1.7,0-1.3.1-2.6-.3-3.6-1.3-.7-.7-1.1-1.6-1.3-2.6-.1-.9,0-1.8.4-2.6-.2.4-.5.8-.9,1.2-2.1,2.1-5.4,2.1-7.5,0-2.1-2.1-2.1-5.4,0-7.5.2-.2.4-.4.6-.5"/>';
    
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

module.exports = Cookie;
