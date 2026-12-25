import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TickIconLight as TickIconLightClassic, TickIconRegular as TickIconRegularClassic, TickIconSolid as TickIconSolidClassic, TickIconThin as TickIconThinClassic } from "../static/classic/t.js";
import { TickIconLight as TickIconLightDuotone, TickIconRegular as TickIconRegularDuotone, TickIconThin as TickIconThinDuotone } from "../static/duotone/t.js";
import { TickIconLight as TickIconLightSharp, TickIconRegular as TickIconRegularSharp, TickIconSolid as TickIconSolidSharp, TickIconThin as TickIconThinSharp } from "../static/sharp/t.js";
import { TickIconLight as TickIconLightSharpDuotone, TickIconRegular as TickIconRegularSharpDuotone, TickIconThin as TickIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TickIconLightClassic,
    "regular": TickIconRegularClassic,
    "solid": TickIconSolidClassic,
    "thin": TickIconThinClassic,
  },
  "duotone": {
    "light": TickIconLightDuotone,
    "regular": TickIconRegularDuotone,
    "thin": TickIconThinDuotone,
  },
  "sharp": {
    "light": TickIconLightSharp,
    "regular": TickIconRegularSharp,
    "solid": TickIconSolidSharp,
    "thin": TickIconThinSharp,
  },
  "sharp-duotone": {
    "light": TickIconLightSharpDuotone,
    "regular": TickIconRegularSharpDuotone,
    "thin": TickIconThinSharpDuotone,
  },
};

export const TickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
