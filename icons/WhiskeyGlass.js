'use strict';

var React = require('react');

function WhiskeyGlass(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M12 12c-0.5593 0-1.09304 0.2342-1.47176 0.64578-0.3787 0.41158-0.56778 0.96294-0.52132 1.52032l1.69434 20.3321C11.9604 37.608 14.56 40 17.68054 40h12.63886c3.1206 0 5.7202-2.392 5.9794-5.5018l1.6942-20.3321c0.0466-0.55738-0.1426-1.10874-0.5212-1.52032C37.093 12.2342 36.5594 12 36 12H12Zm3.00694 14L14.1736 16h19.6528l-0.8334 10H15.00694Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M9,28h30M6,7l2.5,30.5c.3,3.1,2.9,5.5,6,5.5h19c3.1,0,5.7-2.4,6-5.5l2.5-30.5H6Z"/>';
    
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

module.exports = WhiskeyGlass;
