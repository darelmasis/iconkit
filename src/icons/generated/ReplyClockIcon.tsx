import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ReplyClockIconLight as ReplyClockIconLightClassic, ReplyClockIconRegular as ReplyClockIconRegularClassic, ReplyClockIconSolid as ReplyClockIconSolidClassic, ReplyClockIconThin as ReplyClockIconThinClassic } from "../static/classic/r.js";
import { ReplyClockIconDefault as ReplyClockIconDefaultDuotone, ReplyClockIconLight as ReplyClockIconLightDuotone, ReplyClockIconRegular as ReplyClockIconRegularDuotone, ReplyClockIconThin as ReplyClockIconThinDuotone } from "../static/duotone/r.js";
import { ReplyClockIconLight as ReplyClockIconLightSharp, ReplyClockIconRegular as ReplyClockIconRegularSharp, ReplyClockIconSolid as ReplyClockIconSolidSharp, ReplyClockIconThin as ReplyClockIconThinSharp } from "../static/sharp/r.js";
import { ReplyClockIconLight as ReplyClockIconLightSharpDuotone, ReplyClockIconRegular as ReplyClockIconRegularSharpDuotone, ReplyClockIconSolid as ReplyClockIconSolidSharpDuotone, ReplyClockIconThin as ReplyClockIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ReplyClockIconLightClassic,
    "regular": ReplyClockIconRegularClassic,
    "solid": ReplyClockIconSolidClassic,
    "thin": ReplyClockIconThinClassic,
  },
  "duotone": {
    "default": ReplyClockIconDefaultDuotone,
    "light": ReplyClockIconLightDuotone,
    "regular": ReplyClockIconRegularDuotone,
    "thin": ReplyClockIconThinDuotone,
  },
  "sharp": {
    "light": ReplyClockIconLightSharp,
    "regular": ReplyClockIconRegularSharp,
    "solid": ReplyClockIconSolidSharp,
    "thin": ReplyClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": ReplyClockIconLightSharpDuotone,
    "regular": ReplyClockIconRegularSharpDuotone,
    "solid": ReplyClockIconSolidSharpDuotone,
    "thin": ReplyClockIconThinSharpDuotone,
  },
};

export const ReplyClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
