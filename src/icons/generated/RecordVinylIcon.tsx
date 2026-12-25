import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RecordVinylIconLight as RecordVinylIconLightClassic, RecordVinylIconRegular as RecordVinylIconRegularClassic, RecordVinylIconSolid as RecordVinylIconSolidClassic, RecordVinylIconThin as RecordVinylIconThinClassic } from "../static/classic/r.js";
import { RecordVinylIconDefault as RecordVinylIconDefaultDuotone, RecordVinylIconLight as RecordVinylIconLightDuotone, RecordVinylIconRegular as RecordVinylIconRegularDuotone, RecordVinylIconThin as RecordVinylIconThinDuotone } from "../static/duotone/r.js";
import { RecordVinylIconLight as RecordVinylIconLightSharp, RecordVinylIconRegular as RecordVinylIconRegularSharp, RecordVinylIconSolid as RecordVinylIconSolidSharp, RecordVinylIconThin as RecordVinylIconThinSharp } from "../static/sharp/r.js";
import { RecordVinylIconLight as RecordVinylIconLightSharpDuotone, RecordVinylIconRegular as RecordVinylIconRegularSharpDuotone, RecordVinylIconSolid as RecordVinylIconSolidSharpDuotone, RecordVinylIconThin as RecordVinylIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RecordVinylIconLightClassic,
    "regular": RecordVinylIconRegularClassic,
    "solid": RecordVinylIconSolidClassic,
    "thin": RecordVinylIconThinClassic,
  },
  "duotone": {
    "default": RecordVinylIconDefaultDuotone,
    "light": RecordVinylIconLightDuotone,
    "regular": RecordVinylIconRegularDuotone,
    "thin": RecordVinylIconThinDuotone,
  },
  "sharp": {
    "light": RecordVinylIconLightSharp,
    "regular": RecordVinylIconRegularSharp,
    "solid": RecordVinylIconSolidSharp,
    "thin": RecordVinylIconThinSharp,
  },
  "sharp-duotone": {
    "light": RecordVinylIconLightSharpDuotone,
    "regular": RecordVinylIconRegularSharpDuotone,
    "solid": RecordVinylIconSolidSharpDuotone,
    "thin": RecordVinylIconThinSharpDuotone,
  },
};

export const RecordVinylIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
