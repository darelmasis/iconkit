import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  JoystickIconSemibold,
} from "../../../icons/static/whiteboard/j.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const JoystickVariants = {
  "semibold": JoystickIconSemibold,
};

export const JoystickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JoystickVariants[variant as keyof typeof JoystickVariants]
      ?? JoystickVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JoystickIcon instead. */
export { JoystickIcon as Joystick };
