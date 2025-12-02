'use strict';

var React = require('react');

function WaterBottle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M18 6c0-1.10456 0.89544-2 2-2h10c1.1046 0 2 0.89544 2 2v4c0 1.10456-0.8954 2-2 2h-10c-1.10456 0-2-0.89544-2-2V6Zm-0.25324 10c-1.58486 1.14528-3.52568 3.11106-3.72926 6H35.9826c-0.2036-2.88894-2.1446-4.85472-3.7294-6H17.74676Zm17.76324 10H14.48992c0.30256 0.9106 0.70528 1.5596 1.08854 2.0792 0.10798 0.1466 0.19226 0.2616 0.25764 0.351l0.09444 0.1288c-0.0745 0.1168-0.16556 0.2348-0.31528 0.429-0.05882 0.0764-0.12666 0.1644-0.20612 0.2686-0.45172 0.593-1.08624 1.4806-1.319 2.7434H35.9098c-0.2326-1.2628-0.8672-2.1504-1.319-2.7434-0.0794-0.1042-0.1472-0.1922-0.206-0.2686-0.1498-0.1942-0.2408-0.3124-0.3154-0.429l0.0944-0.1288c0.0654-0.0892 0.1498-0.2044 0.2578-0.351 0.3832-0.5196 0.786-1.1686 1.0884-2.0792ZM36 36H14v2c0 3.222 3.15464 6 7 6 1.7414 0 3.0576-0.4942 4-1.1098 0.9424 0.6156 2.2586 1.1098 4 1.1098 3.8454 0 7-2.778 7-6v-2Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M21.5,12v4s-6,2-6,6.5,2,4.5,2,6-2,2.3-2,4.5v5c0,1.9,2,4,5,4s4-1.9,4-1.9c0,0,1,1.9,4,1.9s5-2.1,5-4v-5c0-2.3-2-3-2-4.5s2-1.5,2-6-6-6.5-6-6.5v-4M21.5,12h-2v-6h10v6h-2M21.5,12h6M15.6,24h17.8M15.5,34h18"/>';
    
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

module.exports = WaterBottle;
