import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  JoystickIconRegular,
} from "../../../icons/static/pixel/j.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const JoystickVariants = {
  "regular": JoystickIconRegular,
};

export const JoystickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JoystickVariants[variant as keyof typeof JoystickVariants]
      ?? JoystickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JoystickIcon instead. */
export { JoystickIcon as Joystick };
