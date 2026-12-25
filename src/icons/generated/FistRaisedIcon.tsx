import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FistRaisedIconLight as FistRaisedIconLightClassic, FistRaisedIconRegular as FistRaisedIconRegularClassic, FistRaisedIconSolid as FistRaisedIconSolidClassic, FistRaisedIconThin as FistRaisedIconThinClassic } from "../static/classic/f.js";
import { FistRaisedIconDefault as FistRaisedIconDefaultDuotone, FistRaisedIconLight as FistRaisedIconLightDuotone, FistRaisedIconRegular as FistRaisedIconRegularDuotone, FistRaisedIconThin as FistRaisedIconThinDuotone } from "../static/duotone/f.js";
import { FistRaisedIconLight as FistRaisedIconLightSharp, FistRaisedIconRegular as FistRaisedIconRegularSharp, FistRaisedIconSolid as FistRaisedIconSolidSharp, FistRaisedIconThin as FistRaisedIconThinSharp } from "../static/sharp/f.js";
import { FistRaisedIconLight as FistRaisedIconLightSharpDuotone, FistRaisedIconRegular as FistRaisedIconRegularSharpDuotone, FistRaisedIconSolid as FistRaisedIconSolidSharpDuotone, FistRaisedIconThin as FistRaisedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FistRaisedIconLightClassic,
    "regular": FistRaisedIconRegularClassic,
    "solid": FistRaisedIconSolidClassic,
    "thin": FistRaisedIconThinClassic,
  },
  "duotone": {
    "default": FistRaisedIconDefaultDuotone,
    "light": FistRaisedIconLightDuotone,
    "regular": FistRaisedIconRegularDuotone,
    "thin": FistRaisedIconThinDuotone,
  },
  "sharp": {
    "light": FistRaisedIconLightSharp,
    "regular": FistRaisedIconRegularSharp,
    "solid": FistRaisedIconSolidSharp,
    "thin": FistRaisedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FistRaisedIconLightSharpDuotone,
    "regular": FistRaisedIconRegularSharpDuotone,
    "solid": FistRaisedIconSolidSharpDuotone,
    "thin": FistRaisedIconThinSharpDuotone,
  },
};

export const FistRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
