import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownLongToLineIconLight as DownLongToLineIconLightClassic, DownLongToLineIconRegular as DownLongToLineIconRegularClassic, DownLongToLineIconSolid as DownLongToLineIconSolidClassic, DownLongToLineIconThin as DownLongToLineIconThinClassic } from "../static/classic/d.js";
import { DownLongToLineIconDefault as DownLongToLineIconDefaultDuotone, DownLongToLineIconLight as DownLongToLineIconLightDuotone, DownLongToLineIconRegular as DownLongToLineIconRegularDuotone, DownLongToLineIconThin as DownLongToLineIconThinDuotone } from "../static/duotone/d.js";
import { DownLongToLineIconLight as DownLongToLineIconLightSharp, DownLongToLineIconRegular as DownLongToLineIconRegularSharp, DownLongToLineIconSolid as DownLongToLineIconSolidSharp, DownLongToLineIconThin as DownLongToLineIconThinSharp } from "../static/sharp/d.js";
import { DownLongToLineIconLight as DownLongToLineIconLightSharpDuotone, DownLongToLineIconRegular as DownLongToLineIconRegularSharpDuotone, DownLongToLineIconSolid as DownLongToLineIconSolidSharpDuotone, DownLongToLineIconThin as DownLongToLineIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownLongToLineIconLightClassic,
    "regular": DownLongToLineIconRegularClassic,
    "solid": DownLongToLineIconSolidClassic,
    "thin": DownLongToLineIconThinClassic,
  },
  "duotone": {
    "default": DownLongToLineIconDefaultDuotone,
    "light": DownLongToLineIconLightDuotone,
    "regular": DownLongToLineIconRegularDuotone,
    "thin": DownLongToLineIconThinDuotone,
  },
  "sharp": {
    "light": DownLongToLineIconLightSharp,
    "regular": DownLongToLineIconRegularSharp,
    "solid": DownLongToLineIconSolidSharp,
    "thin": DownLongToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownLongToLineIconLightSharpDuotone,
    "regular": DownLongToLineIconRegularSharpDuotone,
    "solid": DownLongToLineIconSolidSharpDuotone,
    "thin": DownLongToLineIconThinSharpDuotone,
  },
};

export const DownLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
