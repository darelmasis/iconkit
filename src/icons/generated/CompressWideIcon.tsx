import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CompressWideIconLight as CompressWideIconLightClassic, CompressWideIconRegular as CompressWideIconRegularClassic, CompressWideIconSolid as CompressWideIconSolidClassic, CompressWideIconThin as CompressWideIconThinClassic } from "../static/classic/c.js";
import { CompressWideIconDefault as CompressWideIconDefaultDuotone, CompressWideIconLight as CompressWideIconLightDuotone, CompressWideIconRegular as CompressWideIconRegularDuotone, CompressWideIconThin as CompressWideIconThinDuotone } from "../static/duotone/c.js";
import { CompressWideIconLight as CompressWideIconLightSharp, CompressWideIconRegular as CompressWideIconRegularSharp, CompressWideIconSolid as CompressWideIconSolidSharp, CompressWideIconThin as CompressWideIconThinSharp } from "../static/sharp/c.js";
import { CompressWideIconLight as CompressWideIconLightSharpDuotone, CompressWideIconRegular as CompressWideIconRegularSharpDuotone, CompressWideIconSolid as CompressWideIconSolidSharpDuotone, CompressWideIconThin as CompressWideIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CompressWideIconLightClassic,
    "regular": CompressWideIconRegularClassic,
    "solid": CompressWideIconSolidClassic,
    "thin": CompressWideIconThinClassic,
  },
  "duotone": {
    "default": CompressWideIconDefaultDuotone,
    "light": CompressWideIconLightDuotone,
    "regular": CompressWideIconRegularDuotone,
    "thin": CompressWideIconThinDuotone,
  },
  "sharp": {
    "light": CompressWideIconLightSharp,
    "regular": CompressWideIconRegularSharp,
    "solid": CompressWideIconSolidSharp,
    "thin": CompressWideIconThinSharp,
  },
  "sharp-duotone": {
    "light": CompressWideIconLightSharpDuotone,
    "regular": CompressWideIconRegularSharpDuotone,
    "solid": CompressWideIconSolidSharpDuotone,
    "thin": CompressWideIconThinSharpDuotone,
  },
};

export const CompressWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
