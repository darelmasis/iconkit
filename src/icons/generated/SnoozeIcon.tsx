import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnoozeIconLight as SnoozeIconLightClassic, SnoozeIconRegular as SnoozeIconRegularClassic, SnoozeIconSolid as SnoozeIconSolidClassic, SnoozeIconThin as SnoozeIconThinClassic } from "../static/classic/s.js";
import { SnoozeIconDefault as SnoozeIconDefaultDuotone, SnoozeIconLight as SnoozeIconLightDuotone, SnoozeIconRegular as SnoozeIconRegularDuotone, SnoozeIconThin as SnoozeIconThinDuotone } from "../static/duotone/s.js";
import { SnoozeIconLight as SnoozeIconLightSharp, SnoozeIconRegular as SnoozeIconRegularSharp, SnoozeIconSolid as SnoozeIconSolidSharp, SnoozeIconThin as SnoozeIconThinSharp } from "../static/sharp/s.js";
import { SnoozeIconLight as SnoozeIconLightSharpDuotone, SnoozeIconRegular as SnoozeIconRegularSharpDuotone, SnoozeIconSolid as SnoozeIconSolidSharpDuotone, SnoozeIconThin as SnoozeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SnoozeIconLightClassic,
    "regular": SnoozeIconRegularClassic,
    "solid": SnoozeIconSolidClassic,
    "thin": SnoozeIconThinClassic,
  },
  "duotone": {
    "default": SnoozeIconDefaultDuotone,
    "light": SnoozeIconLightDuotone,
    "regular": SnoozeIconRegularDuotone,
    "thin": SnoozeIconThinDuotone,
  },
  "sharp": {
    "light": SnoozeIconLightSharp,
    "regular": SnoozeIconRegularSharp,
    "solid": SnoozeIconSolidSharp,
    "thin": SnoozeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnoozeIconLightSharpDuotone,
    "regular": SnoozeIconRegularSharpDuotone,
    "solid": SnoozeIconSolidSharpDuotone,
    "thin": SnoozeIconThinSharpDuotone,
  },
};

export const SnoozeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
