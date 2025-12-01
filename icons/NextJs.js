'use strict';

var React = require('react');

function NextJs(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,.7C5.7.7.7,5.7.7,12s5.1,11.3,11.3,11.3,11.3-5.1,11.3-11.3S18.3.7,12,.7ZM15.1,7.5h1.5v6h-1.5v-6ZM18.2,21.4l-9.2-12v7.1h-1.5V7.5h1.9l10.1,13c-.4.3-.8.6-1.2.9h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<polyline points="17.8 31.2 17.8 15.8 35 38.4"/>   <line x1="30.3" y1="26.1" x2="30.3" y2="15.8" stroke-miterlimit="10"/>   <circle cx="24" cy="24" r="18.1" stroke-miterlimit="10"/>';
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

module.exports = NextJs;
