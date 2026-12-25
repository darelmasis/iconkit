import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ColumnsIconLight as ColumnsIconLightClassic, ColumnsIconRegular as ColumnsIconRegularClassic, ColumnsIconSolid as ColumnsIconSolidClassic, ColumnsIconThin as ColumnsIconThinClassic } from "../static/classic/c.js";
import { ColumnsIconDefault as ColumnsIconDefaultDuotone, ColumnsIconLight as ColumnsIconLightDuotone, ColumnsIconRegular as ColumnsIconRegularDuotone, ColumnsIconThin as ColumnsIconThinDuotone } from "../static/duotone/c.js";
import { ColumnsIconLight as ColumnsIconLightSharp, ColumnsIconRegular as ColumnsIconRegularSharp, ColumnsIconSolid as ColumnsIconSolidSharp, ColumnsIconThin as ColumnsIconThinSharp } from "../static/sharp/c.js";
import { ColumnsIconLight as ColumnsIconLightSharpDuotone, ColumnsIconRegular as ColumnsIconRegularSharpDuotone, ColumnsIconSolid as ColumnsIconSolidSharpDuotone, ColumnsIconThin as ColumnsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ColumnsIconLightClassic,
    "regular": ColumnsIconRegularClassic,
    "solid": ColumnsIconSolidClassic,
    "thin": ColumnsIconThinClassic,
  },
  "duotone": {
    "default": ColumnsIconDefaultDuotone,
    "light": ColumnsIconLightDuotone,
    "regular": ColumnsIconRegularDuotone,
    "thin": ColumnsIconThinDuotone,
  },
  "sharp": {
    "light": ColumnsIconLightSharp,
    "regular": ColumnsIconRegularSharp,
    "solid": ColumnsIconSolidSharp,
    "thin": ColumnsIconThinSharp,
  },
  "sharp-duotone": {
    "light": ColumnsIconLightSharpDuotone,
    "regular": ColumnsIconRegularSharpDuotone,
    "solid": ColumnsIconSolidSharpDuotone,
    "thin": ColumnsIconThinSharpDuotone,
  },
};

export const ColumnsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
