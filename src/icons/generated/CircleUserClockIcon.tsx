import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserClockIconLight as CircleUserClockIconLightClassic, CircleUserClockIconRegular as CircleUserClockIconRegularClassic, CircleUserClockIconSolid as CircleUserClockIconSolidClassic, CircleUserClockIconThin as CircleUserClockIconThinClassic } from "../static/classic/c.js";
import { CircleUserClockIconDefault as CircleUserClockIconDefaultDuotone, CircleUserClockIconLight as CircleUserClockIconLightDuotone, CircleUserClockIconRegular as CircleUserClockIconRegularDuotone, CircleUserClockIconThin as CircleUserClockIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserClockIconLight as CircleUserClockIconLightSharp, CircleUserClockIconRegular as CircleUserClockIconRegularSharp, CircleUserClockIconSolid as CircleUserClockIconSolidSharp, CircleUserClockIconThin as CircleUserClockIconThinSharp } from "../static/sharp/c.js";
import { CircleUserClockIconLight as CircleUserClockIconLightSharpDuotone, CircleUserClockIconRegular as CircleUserClockIconRegularSharpDuotone, CircleUserClockIconSolid as CircleUserClockIconSolidSharpDuotone, CircleUserClockIconThin as CircleUserClockIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserClockIconLightClassic,
    "regular": CircleUserClockIconRegularClassic,
    "solid": CircleUserClockIconSolidClassic,
    "thin": CircleUserClockIconThinClassic,
  },
  "duotone": {
    "default": CircleUserClockIconDefaultDuotone,
    "light": CircleUserClockIconLightDuotone,
    "regular": CircleUserClockIconRegularDuotone,
    "thin": CircleUserClockIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserClockIconLightSharp,
    "regular": CircleUserClockIconRegularSharp,
    "solid": CircleUserClockIconSolidSharp,
    "thin": CircleUserClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserClockIconLightSharpDuotone,
    "regular": CircleUserClockIconRegularSharpDuotone,
    "solid": CircleUserClockIconSolidSharpDuotone,
    "thin": CircleUserClockIconThinSharpDuotone,
  },
};

export const CircleUserClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
