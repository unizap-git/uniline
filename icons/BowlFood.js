'use strict';

var React = require('react');

function BowlFood(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M42 22.0002c0-1.763-0.7598-3.3462-1.968-4.4429 1.0062-2.67692 0.4354-5.94288-1.9626-7.88426-2.118-1.7148-4.9522-1.95136-7.2542-0.84102-0.5816-0.78166-1.3264-1.40846-2.179-1.86358-1.6458-0.87846-3.6052-1.07898-5.4826-0.71274-2.4344 0.4749-4.36514 2.07116-5.36074 4.1481-0.17966-0.1053-0.36448-0.2033-0.55428-0.29322-1.72054-0.81504-3.78256-0.92484-5.82898 0.10584-2.81206 1.4163-4.26058 4.70514-3.68788 7.7008-0.32242 0.28936-0.6105 0.62092-0.85574 0.99636C6.26492 19.8337 6 20.8964 6 22.0002c0 1.1012 0.89 1.9944 1.98994 1.9998H40.01c1.1-0.0054 1.99-0.8986 1.99-1.9998Zm-13.781-1.5308c-0.4588-1.00476-1.6454-1.44724-2.65-0.98834-1.0048 0.4589-2.1912 0.01642-2.6502-0.9883-0.4588-1.00474-0.0164-2.19124 0.9884-2.65014 3.0142-1.37672 6.5736-0.04926 7.9504 2.96494 0.4588 1.00472 0.0164 2.19124-0.9884 2.65004-1.0048 0.459-2.1912 0.0166-2.6502-0.9882Z" clip-rule="evenodd"/>   <path fill="__FILL_COLOR__" d="M40.7186 30.4482c0.5656-1.1898-0.39-2.4482-1.7074-2.4482H8.98878c-1.3174 0-2.273 1.2584-1.70742 2.4482 1.70654 3.5902 4.8356 6.4646 8.67186 8.1444V40c0 1.1046 0.89544 2 2 2h12.09358c1.1046 0 2-0.8954 2-2v-1.4074c3.8362-1.6798 6.9654-4.5542 8.6718-8.1444Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M37.6,26.2h4.5c-.8,5.8-5.2,10.6-11.3,12.7v3.1h-13.7v-3.1c-6-2.1-10.4-6.9-11.3-12.7h31.7ZM37.6,26.2c2.5,0,4.5-2,4.5-4.5s-1.2-3.6-3-4.3M37.6,26.2h0M37.6,17.2c.5,0,1.1,0,1.6.3M39.1,17.5c1.9-2.3,1.7-6-.6-7.9s-5.8-1.5-7.7.8c-.7-3.4-4-4.9-7.4-4.2-3.4.7-5.6,4-5,7.4-1.4-2.7-4.4-4.7-7.7-3.1-2.7,1.4-3.9,5-2.5,7.6M8.3,18c-1.5.6-2.4,2.2-2.4,3.9s1.9,4.3,4.3,4.3M8.3,18c.6-.3,2.5-.9,4.6.8M24.8,16.8c2.3-1,5,0,6,2.2"/>';
    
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

module.exports = BowlFood;
