import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UpLongToLineIconLight as UpLongToLineIconLightClassic, UpLongToLineIconRegular as UpLongToLineIconRegularClassic, UpLongToLineIconSolid as UpLongToLineIconSolidClassic, UpLongToLineIconThin as UpLongToLineIconThinClassic } from "../static/classic/u.js";
import { UpLongToLineIconDefault as UpLongToLineIconDefaultDuotone, UpLongToLineIconLight as UpLongToLineIconLightDuotone, UpLongToLineIconRegular as UpLongToLineIconRegularDuotone, UpLongToLineIconThin as UpLongToLineIconThinDuotone } from "../static/duotone/u.js";
import { UpLongToLineIconLight as UpLongToLineIconLightSharp, UpLongToLineIconRegular as UpLongToLineIconRegularSharp, UpLongToLineIconSolid as UpLongToLineIconSolidSharp, UpLongToLineIconThin as UpLongToLineIconThinSharp } from "../static/sharp/u.js";
import { UpLongToLineIconLight as UpLongToLineIconLightSharpDuotone, UpLongToLineIconRegular as UpLongToLineIconRegularSharpDuotone, UpLongToLineIconSolid as UpLongToLineIconSolidSharpDuotone, UpLongToLineIconThin as UpLongToLineIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UpLongToLineIconLightClassic,
    "regular": UpLongToLineIconRegularClassic,
    "solid": UpLongToLineIconSolidClassic,
    "thin": UpLongToLineIconThinClassic,
  },
  "duotone": {
    "default": UpLongToLineIconDefaultDuotone,
    "light": UpLongToLineIconLightDuotone,
    "regular": UpLongToLineIconRegularDuotone,
    "thin": UpLongToLineIconThinDuotone,
  },
  "sharp": {
    "light": UpLongToLineIconLightSharp,
    "regular": UpLongToLineIconRegularSharp,
    "solid": UpLongToLineIconSolidSharp,
    "thin": UpLongToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": UpLongToLineIconLightSharpDuotone,
    "regular": UpLongToLineIconRegularSharpDuotone,
    "solid": UpLongToLineIconSolidSharpDuotone,
    "thin": UpLongToLineIconThinSharpDuotone,
  },
};

export const UpLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
