import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TentDoublePeakIconLight as TentDoublePeakIconLightClassic, TentDoublePeakIconRegular as TentDoublePeakIconRegularClassic, TentDoublePeakIconSolid as TentDoublePeakIconSolidClassic, TentDoublePeakIconThin as TentDoublePeakIconThinClassic } from "../static/classic/t.js";
import { TentDoublePeakIconDefault as TentDoublePeakIconDefaultDuotone, TentDoublePeakIconLight as TentDoublePeakIconLightDuotone, TentDoublePeakIconRegular as TentDoublePeakIconRegularDuotone, TentDoublePeakIconThin as TentDoublePeakIconThinDuotone } from "../static/duotone/t.js";
import { TentDoublePeakIconLight as TentDoublePeakIconLightSharp, TentDoublePeakIconRegular as TentDoublePeakIconRegularSharp, TentDoublePeakIconSolid as TentDoublePeakIconSolidSharp, TentDoublePeakIconThin as TentDoublePeakIconThinSharp } from "../static/sharp/t.js";
import { TentDoublePeakIconLight as TentDoublePeakIconLightSharpDuotone, TentDoublePeakIconRegular as TentDoublePeakIconRegularSharpDuotone, TentDoublePeakIconSolid as TentDoublePeakIconSolidSharpDuotone, TentDoublePeakIconThin as TentDoublePeakIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TentDoublePeakIconLightClassic,
    "regular": TentDoublePeakIconRegularClassic,
    "solid": TentDoublePeakIconSolidClassic,
    "thin": TentDoublePeakIconThinClassic,
  },
  "duotone": {
    "default": TentDoublePeakIconDefaultDuotone,
    "light": TentDoublePeakIconLightDuotone,
    "regular": TentDoublePeakIconRegularDuotone,
    "thin": TentDoublePeakIconThinDuotone,
  },
  "sharp": {
    "light": TentDoublePeakIconLightSharp,
    "regular": TentDoublePeakIconRegularSharp,
    "solid": TentDoublePeakIconSolidSharp,
    "thin": TentDoublePeakIconThinSharp,
  },
  "sharp-duotone": {
    "light": TentDoublePeakIconLightSharpDuotone,
    "regular": TentDoublePeakIconRegularSharpDuotone,
    "solid": TentDoublePeakIconSolidSharpDuotone,
    "thin": TentDoublePeakIconThinSharpDuotone,
  },
};

export const TentDoublePeakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
