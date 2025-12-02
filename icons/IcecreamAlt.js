'use strict';

var React = require('react');

function IcecreamAlt(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M32 24H16l8 18 8-18Z"/>   <path fill="__FILL_COLOR__" d="M28 12c0 1.10456 0.8954 2 2 2s2-0.89544 2-2h-4ZM19.57486 18.66546c0.91974 0.61158 2.16114 0.3617 2.77274-0.55812 0.6116-0.9198 0.3618-2.16124-0.558-2.7728L19.57486 18.66546ZM30.7786 22c-1.1046 0-2 0.8954-2 2s0.8954 2 2 2v-4Zm-4.4252-10.66546c-0.9198 0.61156-1.1696 1.853-0.5582 2.7728 0.6116 0.91982 1.853 1.1697 2.773 0.55812l-2.2148-3.33092ZM16 24v-2c-0.67702 0-1.30806 0.3426-1.67698 0.9102-0.36892 0.5676-0.4256 1.2834-0.15064 1.902L16 24Zm16 0 1.8276 0.8122c0.275-0.6186 0.2182-1.3344-0.1506-1.902C33.308 22.3426 32.677 22 32 22v2Zm-8 18-1.8276 0.8122c0.321 0.7224 1.0372 1.1878 1.8276 1.1878s1.5066-0.4654 1.8276-1.1878L24 42ZM20 12c0-2.20914 1.7908-4 4-4V4C19.58172 4 16 7.58172 16 12h4Zm4-4c2.2092 0 4 1.79086 4 4h4c0-4.41828-3.5818-8-8-8v4Zm-2.2104 7.33454C20.7066 14.61456 20 13.38938 20 12H16c0 2.78456 1.42432 5.2356 3.57486 6.66546l2.21474-3.33092ZM18 22c-2.20914 0-4-1.7908-4-4H10c0 4.4182 3.58172 8 8 8v-4ZM14 18c0-2.20914 1.79086-4 4-4V10C13.58172 10 10 13.58172 10 18h4Zm20.7786 0c0 2.2092-1.791 4-4 4v4c4.4182 0 8-3.5818 8-8h-4Zm-4-4c2.209 0 4 1.79086 4 4h4c0-4.41828-3.5818-8-8-8v4Zm-2.2104 0.66546C29.2004 14.245 29.9578 14 30.7786 14V10c-1.6328 0-3.157 0.4913-4.4252 1.33454l2.2148 3.33092ZM16 26h16v-4H16v4Zm14.1724-2.8122-8 18 3.6552 1.6244 8-18-3.6552-1.6244Zm-4.3448 18-7.99998-18-3.65524 1.6244 8.00002 18 3.6552-1.6244Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M17.8,11.9c0-3.3,2.7-6,6-6s6,2.7,6,6M17.8,11.9c0,2.1,1.1,3.9,2.7,5M17.8,11.9c-3.3,0-6,2.7-6,6s2.7,6,6,6M30.6,24c3.3,0,6-2.7,6-6s-2.7-6-6-6-2.4.4-3.3,1M15.8,24h16.1l-8,18.1-8-18.1Z"/>';
    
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

module.exports = IcecreamAlt;
