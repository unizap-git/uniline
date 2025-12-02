'use strict';

var React = require('react');

function CubesStacked(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M23.0078 6.26352c0.6148-0.35136 1.3696-0.35136 1.9846 0l7.1108 4.0634L24 14.85208 15.89682 10.32692l7.11098-4.0634Zm-9.00776 7.5856L14 20.5536l-6.31644 3.6094 8.28236 4.41L22 25.125V18.31664L14.00004 13.84912ZM6 27.7982v7.6304c0 0.7176 0.38458 1.3804 1.00772 1.7364l6.9923 3.9956V32.058L6 27.7982Zm12.00002 13.3624L24 37.732l6 3.4286v-9.1428l-6-3.4286-5.99998 3.4284v9.143Zm15.99998 0 6.9922-3.9956c0.6232-0.356 1.0078-1.0188 1.0078-1.7364v-7.6304l-8 4.2598v9.1026Zm6.3164-16.9976L34 20.5536V13.84914l-8 4.4675v6.80836l6.0342 3.448 8.2822-4.41Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15,21.4l9,5.1M15,21.4l-9,5.1M15,21.4v-10.3M24,26.6v10.3M24,26.6l-9,5.1M24,26.6l9-5.1M24,26.6v-10.3M24,26.6l9,5.1M24,36.9l-9,5.1M24,36.9l9,5.1M15,42l-9-5.1v-10.3M15,42v-10.3M6,26.6l9,5.1M33,11.1l-9-5.1-9,5.1M33,11.1v10.3M33,11.1l-9,5.1M33,21.4l9,5.1M15,11.1l9,5.1M42,26.6v10.3l-9,5.1M42,26.6l-9,5.1M33,42v-10.3"/>';
    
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

module.exports = CubesStacked;
