import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RecycleIconLight as RecycleIconLightClassic, RecycleIconRegular as RecycleIconRegularClassic, RecycleIconSolid as RecycleIconSolidClassic, RecycleIconThin as RecycleIconThinClassic } from "../static/classic/r.js";
import { RecycleIconDefault as RecycleIconDefaultDuotone, RecycleIconLight as RecycleIconLightDuotone, RecycleIconRegular as RecycleIconRegularDuotone, RecycleIconThin as RecycleIconThinDuotone } from "../static/duotone/r.js";
import { RecycleIconLight as RecycleIconLightSharp, RecycleIconRegular as RecycleIconRegularSharp, RecycleIconSolid as RecycleIconSolidSharp, RecycleIconThin as RecycleIconThinSharp } from "../static/sharp/r.js";
import { RecycleIconLight as RecycleIconLightSharpDuotone, RecycleIconRegular as RecycleIconRegularSharpDuotone, RecycleIconSolid as RecycleIconSolidSharpDuotone, RecycleIconThin as RecycleIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RecycleIconLightClassic,
    "regular": RecycleIconRegularClassic,
    "solid": RecycleIconSolidClassic,
    "thin": RecycleIconThinClassic,
  },
  "duotone": {
    "default": RecycleIconDefaultDuotone,
    "light": RecycleIconLightDuotone,
    "regular": RecycleIconRegularDuotone,
    "thin": RecycleIconThinDuotone,
  },
  "sharp": {
    "light": RecycleIconLightSharp,
    "regular": RecycleIconRegularSharp,
    "solid": RecycleIconSolidSharp,
    "thin": RecycleIconThinSharp,
  },
  "sharp-duotone": {
    "light": RecycleIconLightSharpDuotone,
    "regular": RecycleIconRegularSharpDuotone,
    "solid": RecycleIconSolidSharpDuotone,
    "thin": RecycleIconThinSharpDuotone,
  },
};

export const RecycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
