'use strict';

var React = require('react');

function MusicRhythm(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M5 42H10" fill="__FILL_COLOR__"/><path d="M5 36H10" fill="__FILL_COLOR__"/><path d="M5 30H10" fill="__FILL_COLOR__"/><path d="M5 24H10" fill="__FILL_COLOR__"/><path d="M16 42H21" fill="__FILL_COLOR__"/><path d="M16 36H21" fill="__FILL_COLOR__"/><path d="M16 30H21" fill="__FILL_COLOR__"/><path d="M16 24H21" fill="__FILL_COLOR__"/><path d="M16 18H21" fill="__FILL_COLOR__"/><path d="M16 12H21" fill="__FILL_COLOR__"/><path d="M16 6H21" fill="__FILL_COLOR__"/><path d="M27 42H32" fill="__FILL_COLOR__"/><path d="M38 42H43" fill="__FILL_COLOR__"/><path d="M27 36H32" fill="__FILL_COLOR__"/><path d="M38 36H43" fill="__FILL_COLOR__"/><path d="M27 30H32" fill="__FILL_COLOR__"/><path d="M38 30H43" fill="__FILL_COLOR__"/><path d="M38 24H43" fill="__FILL_COLOR__"/><path d="M38 18H43" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M5 42H10"/><path d="M5 36H10"/><path d="M5 30H10"/><path d="M5 24H10"/><path d="M16 42H21"/><path d="M16 36H21"/><path d="M16 30H21"/><path d="M16 24H21"/><path d="M16 18H21"/><path d="M16 12H21"/><path d="M16 6H21"/><path d="M27 42H32"/><path d="M38 42H43"/><path d="M27 36H32"/><path d="M38 36H43"/><path d="M27 30H32"/><path d="M38 30H43"/><path d="M38 24H43"/><path d="M38 18H43"/>';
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

module.exports = MusicRhythm;
