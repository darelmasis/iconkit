import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SubscriptIconLight as SubscriptIconLightClassic, SubscriptIconRegular as SubscriptIconRegularClassic, SubscriptIconSolid as SubscriptIconSolidClassic, SubscriptIconThin as SubscriptIconThinClassic } from "../static/classic/s.js";
import { SubscriptIconDefault as SubscriptIconDefaultDuotone, SubscriptIconLight as SubscriptIconLightDuotone, SubscriptIconRegular as SubscriptIconRegularDuotone, SubscriptIconThin as SubscriptIconThinDuotone } from "../static/duotone/s.js";
import { SubscriptIconLight as SubscriptIconLightSharp, SubscriptIconRegular as SubscriptIconRegularSharp, SubscriptIconSolid as SubscriptIconSolidSharp, SubscriptIconThin as SubscriptIconThinSharp } from "../static/sharp/s.js";
import { SubscriptIconLight as SubscriptIconLightSharpDuotone, SubscriptIconRegular as SubscriptIconRegularSharpDuotone, SubscriptIconSolid as SubscriptIconSolidSharpDuotone, SubscriptIconThin as SubscriptIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SubscriptIconLightClassic,
    "regular": SubscriptIconRegularClassic,
    "solid": SubscriptIconSolidClassic,
    "thin": SubscriptIconThinClassic,
  },
  "duotone": {
    "default": SubscriptIconDefaultDuotone,
    "light": SubscriptIconLightDuotone,
    "regular": SubscriptIconRegularDuotone,
    "thin": SubscriptIconThinDuotone,
  },
  "sharp": {
    "light": SubscriptIconLightSharp,
    "regular": SubscriptIconRegularSharp,
    "solid": SubscriptIconSolidSharp,
    "thin": SubscriptIconThinSharp,
  },
  "sharp-duotone": {
    "light": SubscriptIconLightSharpDuotone,
    "regular": SubscriptIconRegularSharpDuotone,
    "solid": SubscriptIconSolidSharpDuotone,
    "thin": SubscriptIconThinSharpDuotone,
  },
};

export const SubscriptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
