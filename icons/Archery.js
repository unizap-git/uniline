'use strict';

var React = require('react');

function Archery(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M13 42C22.9411 42 31 33.9411 31 24C31 14.0589 22.9411 6 13 6"/><circle cx="9" cy="24" r="3" fill="__FILL_COLOR__"/><path d="M12 24L42 24"/><path d="M38 20L42 24L38 28"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M13 42C22.9411 42 31 33.9411 31 24C31 14.0589 22.9411 6 13 6"/><circle cx="9" cy="24" r="3"/><path d="M12 24L42 24"/><path d="M38 20L42 24L38 28"/>';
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

module.exports = Archery;
