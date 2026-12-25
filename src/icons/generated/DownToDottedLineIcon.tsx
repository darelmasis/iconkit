import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownToDottedLineIconLight as DownToDottedLineIconLightClassic, DownToDottedLineIconRegular as DownToDottedLineIconRegularClassic, DownToDottedLineIconSolid as DownToDottedLineIconSolidClassic, DownToDottedLineIconThin as DownToDottedLineIconThinClassic } from "../static/classic/d.js";
import { DownToDottedLineIconDefault as DownToDottedLineIconDefaultDuotone, DownToDottedLineIconLight as DownToDottedLineIconLightDuotone, DownToDottedLineIconRegular as DownToDottedLineIconRegularDuotone, DownToDottedLineIconThin as DownToDottedLineIconThinDuotone } from "../static/duotone/d.js";
import { DownToDottedLineIconLight as DownToDottedLineIconLightSharp, DownToDottedLineIconRegular as DownToDottedLineIconRegularSharp, DownToDottedLineIconSolid as DownToDottedLineIconSolidSharp, DownToDottedLineIconThin as DownToDottedLineIconThinSharp } from "../static/sharp/d.js";
import { DownToDottedLineIconLight as DownToDottedLineIconLightSharpDuotone, DownToDottedLineIconRegular as DownToDottedLineIconRegularSharpDuotone, DownToDottedLineIconSolid as DownToDottedLineIconSolidSharpDuotone, DownToDottedLineIconThin as DownToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownToDottedLineIconLightClassic,
    "regular": DownToDottedLineIconRegularClassic,
    "solid": DownToDottedLineIconSolidClassic,
    "thin": DownToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": DownToDottedLineIconDefaultDuotone,
    "light": DownToDottedLineIconLightDuotone,
    "regular": DownToDottedLineIconRegularDuotone,
    "thin": DownToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": DownToDottedLineIconLightSharp,
    "regular": DownToDottedLineIconRegularSharp,
    "solid": DownToDottedLineIconSolidSharp,
    "thin": DownToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownToDottedLineIconLightSharpDuotone,
    "regular": DownToDottedLineIconRegularSharpDuotone,
    "solid": DownToDottedLineIconSolidSharpDuotone,
    "thin": DownToDottedLineIconThinSharpDuotone,
  },
};

export const DownToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
