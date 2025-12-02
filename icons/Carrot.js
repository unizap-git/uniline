'use strict';

var React = require('react');

function Carrot(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M15.6244 20.6823C14.2892 15.2475 18.4035 10 24 10V10C29.5965 10 33.7108 15.2475 32.3756 20.6824L27.2786 41.4294C26.9078 42.9388 25.5543 44 24 44V44C22.4457 44 21.0922 42.9388 20.7214 41.4294L15.6244 20.6823Z" stroke="__STROKE_COLOR__" stroke-width="4"/><path d="M24 4L24 9.5" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M30.1016 5.5918L27.3744 8.84185" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M18 5.5918L20.7271 8.84185" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M16 19H22" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M25 26H31" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/><path d="M19 34H23" stroke="__STROKE_COLOR__" stroke-width="4" stroke-linecap="round"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15.6244 20.6823C14.2892 15.2475 18.4035 10 24 10V10C29.5965 10 33.7108 15.2475 32.3756 20.6824L27.2786 41.4294C26.9078 42.9388 25.5543 44 24 44V44C22.4457 44 21.0922 42.9388 20.7214 41.4294L15.6244 20.6823Z"/><path d="M24 4L24 9.5"/><path d="M30.1016 5.5918L27.3744 8.84185"/><path d="M18 5.5918L20.7271 8.84185"/><path d="M16 19H22"/><path d="M25 26H31"/><path d="M19 34H23"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Carrot;
