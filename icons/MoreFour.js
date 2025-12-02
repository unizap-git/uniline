'use strict';

var React = require('react');

function MoreFour(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<rect x="17" y="11" width="10" height="9.99975" transform="rotate(-45 17 11)" fill="__FILL_COLOR__"/><rect x="30" y="24" width="10" height="9.99975" transform="rotate(-45 30 24)" fill="__FILL_COLOR__"/><rect x="4" y="24" width="10" height="9.99975" transform="rotate(-45 4 24)" fill="__FILL_COLOR__"/><rect x="17" y="37" width="10" height="9.99975" transform="rotate(-45 17 37)" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="17" y="11" width="10" height="9.99975" transform="rotate(-45 17 11)"/><rect x="30" y="24" width="10" height="9.99975" transform="rotate(-45 30 24)"/><rect x="4" y="24" width="10" height="9.99975" transform="rotate(-45 4 24)"/><rect x="17" y="37" width="10" height="9.99975" transform="rotate(-45 17 37)"/>';
    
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

module.exports = MoreFour;
