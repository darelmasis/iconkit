import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  JoystickIconDuoSemibold,
  JoystickIconFillSemibold,
  JoystickIconSemibold,
} from "../../../icons/static/utility/j.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const JoystickVariants = {
  "duo-semibold": JoystickIconDuoSemibold,
  "fill-semibold": JoystickIconFillSemibold,
  "semibold": JoystickIconSemibold,
};

export const JoystickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JoystickVariants[variant as keyof typeof JoystickVariants]
      ?? JoystickVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JoystickIcon instead. */
export { JoystickIcon as Joystick };
