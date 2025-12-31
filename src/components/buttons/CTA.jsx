import React from "react";
import { buttonProps } from "../props/buttonProps";
export const CTA = ({
  btnText = buttonProps.btnText,
  className = buttonProps.className,
  icon = buttonProps.icon,
}) => {
  return (
    <button className={className}>
      {icon && icon}
      {btnText}
    </button>
  );
};
