import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeftLongToLineIconLight as LeftLongToLineIconLightClassic, LeftLongToLineIconRegular as LeftLongToLineIconRegularClassic, LeftLongToLineIconSolid as LeftLongToLineIconSolidClassic, LeftLongToLineIconThin as LeftLongToLineIconThinClassic } from "../static/classic/l.js";
import { LeftLongToLineIconDefault as LeftLongToLineIconDefaultDuotone, LeftLongToLineIconLight as LeftLongToLineIconLightDuotone, LeftLongToLineIconRegular as LeftLongToLineIconRegularDuotone, LeftLongToLineIconThin as LeftLongToLineIconThinDuotone } from "../static/duotone/l.js";
import { LeftLongToLineIconLight as LeftLongToLineIconLightSharp, LeftLongToLineIconRegular as LeftLongToLineIconRegularSharp, LeftLongToLineIconSolid as LeftLongToLineIconSolidSharp, LeftLongToLineIconThin as LeftLongToLineIconThinSharp } from "../static/sharp/l.js";
import { LeftLongToLineIconLight as LeftLongToLineIconLightSharpDuotone, LeftLongToLineIconRegular as LeftLongToLineIconRegularSharpDuotone, LeftLongToLineIconSolid as LeftLongToLineIconSolidSharpDuotone, LeftLongToLineIconThin as LeftLongToLineIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeftLongToLineIconLightClassic,
    "regular": LeftLongToLineIconRegularClassic,
    "solid": LeftLongToLineIconSolidClassic,
    "thin": LeftLongToLineIconThinClassic,
  },
  "duotone": {
    "default": LeftLongToLineIconDefaultDuotone,
    "light": LeftLongToLineIconLightDuotone,
    "regular": LeftLongToLineIconRegularDuotone,
    "thin": LeftLongToLineIconThinDuotone,
  },
  "sharp": {
    "light": LeftLongToLineIconLightSharp,
    "regular": LeftLongToLineIconRegularSharp,
    "solid": LeftLongToLineIconSolidSharp,
    "thin": LeftLongToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeftLongToLineIconLightSharpDuotone,
    "regular": LeftLongToLineIconRegularSharpDuotone,
    "solid": LeftLongToLineIconSolidSharpDuotone,
    "thin": LeftLongToLineIconThinSharpDuotone,
  },
};

export const LeftLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
