import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RowsIconLight as RowsIconLightClassic, RowsIconRegular as RowsIconRegularClassic, RowsIconSolid as RowsIconSolidClassic, RowsIconThin as RowsIconThinClassic } from "../static/classic/r.js";
import { RowsIconDefault as RowsIconDefaultDuotone, RowsIconLight as RowsIconLightDuotone, RowsIconRegular as RowsIconRegularDuotone, RowsIconThin as RowsIconThinDuotone } from "../static/duotone/r.js";
import { RowsIconLight as RowsIconLightSharp, RowsIconRegular as RowsIconRegularSharp, RowsIconSolid as RowsIconSolidSharp, RowsIconThin as RowsIconThinSharp } from "../static/sharp/r.js";
import { RowsIconLight as RowsIconLightSharpDuotone, RowsIconRegular as RowsIconRegularSharpDuotone, RowsIconSolid as RowsIconSolidSharpDuotone, RowsIconThin as RowsIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RowsIconLightClassic,
    "regular": RowsIconRegularClassic,
    "solid": RowsIconSolidClassic,
    "thin": RowsIconThinClassic,
  },
  "duotone": {
    "default": RowsIconDefaultDuotone,
    "light": RowsIconLightDuotone,
    "regular": RowsIconRegularDuotone,
    "thin": RowsIconThinDuotone,
  },
  "sharp": {
    "light": RowsIconLightSharp,
    "regular": RowsIconRegularSharp,
    "solid": RowsIconSolidSharp,
    "thin": RowsIconThinSharp,
  },
  "sharp-duotone": {
    "light": RowsIconLightSharpDuotone,
    "regular": RowsIconRegularSharpDuotone,
    "solid": RowsIconSolidSharpDuotone,
    "thin": RowsIconThinSharpDuotone,
  },
};

export const RowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
