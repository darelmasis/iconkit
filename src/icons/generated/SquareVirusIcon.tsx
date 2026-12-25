import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareVirusIconLight as SquareVirusIconLightClassic, SquareVirusIconRegular as SquareVirusIconRegularClassic, SquareVirusIconSolid as SquareVirusIconSolidClassic, SquareVirusIconThin as SquareVirusIconThinClassic } from "../static/classic/s.js";
import { SquareVirusIconDefault as SquareVirusIconDefaultDuotone, SquareVirusIconLight as SquareVirusIconLightDuotone, SquareVirusIconRegular as SquareVirusIconRegularDuotone, SquareVirusIconThin as SquareVirusIconThinDuotone } from "../static/duotone/s.js";
import { SquareVirusIconLight as SquareVirusIconLightSharp, SquareVirusIconRegular as SquareVirusIconRegularSharp, SquareVirusIconSolid as SquareVirusIconSolidSharp, SquareVirusIconThin as SquareVirusIconThinSharp } from "../static/sharp/s.js";
import { SquareVirusIconLight as SquareVirusIconLightSharpDuotone, SquareVirusIconRegular as SquareVirusIconRegularSharpDuotone, SquareVirusIconSolid as SquareVirusIconSolidSharpDuotone, SquareVirusIconThin as SquareVirusIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareVirusIconLightClassic,
    "regular": SquareVirusIconRegularClassic,
    "solid": SquareVirusIconSolidClassic,
    "thin": SquareVirusIconThinClassic,
  },
  "duotone": {
    "default": SquareVirusIconDefaultDuotone,
    "light": SquareVirusIconLightDuotone,
    "regular": SquareVirusIconRegularDuotone,
    "thin": SquareVirusIconThinDuotone,
  },
  "sharp": {
    "light": SquareVirusIconLightSharp,
    "regular": SquareVirusIconRegularSharp,
    "solid": SquareVirusIconSolidSharp,
    "thin": SquareVirusIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareVirusIconLightSharpDuotone,
    "regular": SquareVirusIconRegularSharpDuotone,
    "solid": SquareVirusIconSolidSharpDuotone,
    "thin": SquareVirusIconThinSharpDuotone,
  },
};

export const SquareVirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
