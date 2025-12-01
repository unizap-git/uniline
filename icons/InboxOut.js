'use strict';

var React = require('react');

function InboxOut(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M4 30L9 6H39L44 30"/><path d="M4 30H14.9091L16.7273 36H31.2727L33.0909 30H44V43H4V30Z" fill="__FILL_COLOR__"/><path d="M18 20L24 14L30 20"/><path d="M24 26V14"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M4 30L9 6H39L44 30"/><path d="M4 30H14.9091L16.7273 36H31.2727L33.0909 30H44V43H4V30Z"/><path d="M18 20L24 14L30 20"/><path d="M24 26V14"/>';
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

module.exports = InboxOut;
