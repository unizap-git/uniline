'use strict';

var React = require('react');

function DropletBottle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M24 22c-0.4794 0-0.8256 0.1716-0.9458 0.2348-0.1546 0.0816-0.2682 0.1668-0.3296 0.2156-0.1248 0.099-0.2184 0.196-0.2668 0.2474-0.1058 0.113-0.2038 0.2356-0.281 0.336-0.1632 0.212-0.3568 0.4874-0.5618 0.7944-0.4148 0.6206-0.934 1.4568-1.4438 2.3616-0.50744 0.9008-1.02594 1.9056-1.42368 2.8564C18.38148 29.9214 18 31.0172 18 32c0 3.3138 2.6862 6 6 6s6-2.6862 6-6c0-0.9828-0.3814-2.0786-0.7476-2.9538-0.3976-0.9508-0.9162-1.9556-1.4236-2.8564-0.5098-0.9048-1.029-1.741-1.4438-2.3616-0.205-0.307-0.3986-0.5824-0.5618-0.7944-0.0772-0.1004-0.1752-0.223-0.281-0.336-0.0484-0.0514-0.142-0.1484-0.2668-0.2474-0.0614-0.0488-0.175-0.134-0.3296-0.2156C24.8256 22.1716 24.4794 22 24 22Z"/>   <path fill="__FILL_COLOR__" fill-rule="evenodd" d="M20 4c-1.10456 0-2 0.89544-2 2v4c-1.10456 0-2 0.89544-2 2s0.89544 2 2 2v3.03188C14.0777 20.2948 12 24.5852 12 29V38c0 3.3136 2.68628 6 6 6h12c3.3138 0 6-2.6862 6-6v-9c0-4.4148-2.0778-8.7052-6-11.96812V14c1.1046 0 2-0.89544 2-2s-0.8954-2-2-2V6c0-1.10456-0.8954-2-2-2h-8Zm2 14V14h4v4c0 0.62952 0.2964 1.2223 0.8 1.6 3.5608 2.6706 5.2 6.1058 5.2 9.4V38c0 1.1046-0.8954 2-2 2H18c-1.10456 0-2-0.8954-2-2v-9c0-3.2942 1.63922-6.7294 5.2-9.4 0.5036-0.3777 0.8-0.97048 0.8-1.6Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18,12h12M20,6v12c-4,3-6,7-6,11v9c0,2.2,1.8,4,4,4h12c2.2,0,4-1.8,4-4v-9c0-4-2-8-6-11V6h-8ZM28,32c0,2.2-1.8,4-4,4s-4-1.8-4-4,3.8-8,4-8,4,5.8,4,8Z"/>';
    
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

module.exports = DropletBottle;
