import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DumpsterIconLight as DumpsterIconLightClassic, DumpsterIconRegular as DumpsterIconRegularClassic, DumpsterIconSolid as DumpsterIconSolidClassic, DumpsterIconThin as DumpsterIconThinClassic } from "../static/classic/d.js";
import { DumpsterIconDefault as DumpsterIconDefaultDuotone, DumpsterIconLight as DumpsterIconLightDuotone, DumpsterIconRegular as DumpsterIconRegularDuotone, DumpsterIconThin as DumpsterIconThinDuotone } from "../static/duotone/d.js";
import { DumpsterIconLight as DumpsterIconLightSharp, DumpsterIconRegular as DumpsterIconRegularSharp, DumpsterIconSolid as DumpsterIconSolidSharp, DumpsterIconThin as DumpsterIconThinSharp } from "../static/sharp/d.js";
import { DumpsterIconLight as DumpsterIconLightSharpDuotone, DumpsterIconRegular as DumpsterIconRegularSharpDuotone, DumpsterIconSolid as DumpsterIconSolidSharpDuotone, DumpsterIconThin as DumpsterIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DumpsterIconLightClassic,
    "regular": DumpsterIconRegularClassic,
    "solid": DumpsterIconSolidClassic,
    "thin": DumpsterIconThinClassic,
  },
  "duotone": {
    "default": DumpsterIconDefaultDuotone,
    "light": DumpsterIconLightDuotone,
    "regular": DumpsterIconRegularDuotone,
    "thin": DumpsterIconThinDuotone,
  },
  "sharp": {
    "light": DumpsterIconLightSharp,
    "regular": DumpsterIconRegularSharp,
    "solid": DumpsterIconSolidSharp,
    "thin": DumpsterIconThinSharp,
  },
  "sharp-duotone": {
    "light": DumpsterIconLightSharpDuotone,
    "regular": DumpsterIconRegularSharpDuotone,
    "solid": DumpsterIconSolidSharpDuotone,
    "thin": DumpsterIconThinSharpDuotone,
  },
};

export const DumpsterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
