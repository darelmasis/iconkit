import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownFromDottedLineIconLight as DownFromDottedLineIconLightClassic, DownFromDottedLineIconRegular as DownFromDottedLineIconRegularClassic, DownFromDottedLineIconSolid as DownFromDottedLineIconSolidClassic, DownFromDottedLineIconThin as DownFromDottedLineIconThinClassic } from "../static/classic/d.js";
import { DownFromDottedLineIconDefault as DownFromDottedLineIconDefaultDuotone, DownFromDottedLineIconLight as DownFromDottedLineIconLightDuotone, DownFromDottedLineIconRegular as DownFromDottedLineIconRegularDuotone, DownFromDottedLineIconThin as DownFromDottedLineIconThinDuotone } from "../static/duotone/d.js";
import { DownFromDottedLineIconLight as DownFromDottedLineIconLightSharp, DownFromDottedLineIconRegular as DownFromDottedLineIconRegularSharp, DownFromDottedLineIconSolid as DownFromDottedLineIconSolidSharp, DownFromDottedLineIconThin as DownFromDottedLineIconThinSharp } from "../static/sharp/d.js";
import { DownFromDottedLineIconLight as DownFromDottedLineIconLightSharpDuotone, DownFromDottedLineIconRegular as DownFromDottedLineIconRegularSharpDuotone, DownFromDottedLineIconSolid as DownFromDottedLineIconSolidSharpDuotone, DownFromDottedLineIconThin as DownFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownFromDottedLineIconLightClassic,
    "regular": DownFromDottedLineIconRegularClassic,
    "solid": DownFromDottedLineIconSolidClassic,
    "thin": DownFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": DownFromDottedLineIconDefaultDuotone,
    "light": DownFromDottedLineIconLightDuotone,
    "regular": DownFromDottedLineIconRegularDuotone,
    "thin": DownFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": DownFromDottedLineIconLightSharp,
    "regular": DownFromDottedLineIconRegularSharp,
    "solid": DownFromDottedLineIconSolidSharp,
    "thin": DownFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownFromDottedLineIconLightSharpDuotone,
    "regular": DownFromDottedLineIconRegularSharpDuotone,
    "solid": DownFromDottedLineIconSolidSharpDuotone,
    "thin": DownFromDottedLineIconThinSharpDuotone,
  },
};

export const DownFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
