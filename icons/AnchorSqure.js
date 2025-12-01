'use strict';

var React = require('react');

function AnchorSqure(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42 38C42 28.0589 33.9411 18 24 18C14.0589 18 6 28.0589 6 38"/><path d="M20 14L10 14"/><path d="M38 14H28"/><circle cx="24" cy="14" r="4" fill="__FILL_COLOR__"/><rect x="20" y="10" width="8" height="8" fill="__FILL_COLOR__"/><rect x="38" y="11" width="6" height="6" fill="__FILL_COLOR__"/><rect x="4" y="11" width="6" height="6" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M42 38C42 28.0589 33.9411 18 24 18C14.0589 18 6 28.0589 6 38"/><path d="M20 14L10 14"/><path d="M38 14H28"/><circle cx="24" cy="14" r="4"/><rect x="20" y="10" width="8" height="8"/><rect x="38" y="11" width="6" height="6"/><rect x="4" y="11" width="6" height="6"/>';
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

module.exports = AnchorSqure;
