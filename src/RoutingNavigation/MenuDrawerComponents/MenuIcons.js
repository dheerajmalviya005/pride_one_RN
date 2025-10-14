import React from "react";
import Svg, { Path, Rect, Circle, G } from "react-native-svg";

import IconSvg from "../../AssetsComponent/menu-alt-05_svgrepo.com.svg";
import IconSvg1 from "../../AssetsComponent/SVGIcons/Budget planing-rupee.svg";
import IconSvg2 from "../../AssetsComponent/SVGIcons/call-chat-rounded_svgrepo.com.svg";
import IconSvg3 from "../../AssetsComponent/SVGIcons/delete-2_svgrepo.com.svg";
import IconSvg4 from "../../AssetsComponent/SVGIcons/Documents.svg";
import IconSvg5 from "../../AssetsComponent/SVGIcons/Layer_1-2 (1).svg";
import IconSvg6 from "../../AssetsComponent/SVGIcons/Layer_1-2 (2).svg";
import IconSvg7 from "../../AssetsComponent/SVGIcons/Layer_1-2 (3).svg";
import IconSvg8 from "../../AssetsComponent/SVGIcons/Layer_1-2.svg";
import IconSvg9 from "../../AssetsComponent/SVGIcons/Real Estate Investment_-Euro.svg";
import IconSvg10 from "../../AssetsComponent/SVGIcons/Recurring Deposit-Rupee (1).svg";
import IconSvg11 from "../../AssetsComponent/SVGIcons/Recurring Deposit-Rupee.svg";
import IconSvg12 from '../../AssetsComponent/SVGIcons/filter_svgrepo.com.svg'
import IconSvg13 from "../../AssetsComponent/SVGIcons/Recurring Deposit-Rupee.svg";
import IconSvg14 from '../../AssetsComponent/SVGIcons/filter_svgrepo.com.svg'

const makeIcon =
  (Asset) =>
  ({ size = 22, color = "#000000", strokeWidth = 0.5, ...rest }) => (
    <Asset
      width={size}
      height={size}
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      color={color}
      {...rest}
    />
  );

export const IconMenu = makeIcon(IconSvg);
export const Filter = makeIcon(IconSvg12);
export const IconMenu1 = makeIcon(IconSvg14);
export const Filter1 = makeIcon(IconSvg13);
export const IconIPO = makeIcon(IconSvg8);            
export const IconCorpActions = makeIcon(IconSvg5);    
export const IconCalendar = makeIcon(IconSvg6);      
export const IconKYC = makeIcon(IconSvg7);           

export const IconPlans = makeIcon(IconSvg1);         
export const IconShield = makeIcon(IconSvg9);        
export const IconCalc = makeIcon(IconSvg10);         
export const IconDoc = makeIcon(IconSvg4);           
export const IconInfo = makeIcon(IconSvg11);        
export const IconPhone = makeIcon(IconSvg2);        
export const IconTrash = makeIcon(IconSvg3);          

export const Wrap = ({ size = 20, children, ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" {...props}>
    {children}
  </Svg>
);
