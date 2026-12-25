import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSadSweatIconLight as FaceSadSweatIconLightClassic, FaceSadSweatIconRegular as FaceSadSweatIconRegularClassic, FaceSadSweatIconSolid as FaceSadSweatIconSolidClassic, FaceSadSweatIconThin as FaceSadSweatIconThinClassic } from "../static/classic/f.js";
import { FaceSadSweatIconDefault as FaceSadSweatIconDefaultDuotone, FaceSadSweatIconLight as FaceSadSweatIconLightDuotone, FaceSadSweatIconRegular as FaceSadSweatIconRegularDuotone, FaceSadSweatIconThin as FaceSadSweatIconThinDuotone } from "../static/duotone/f.js";
import { FaceSadSweatIconLight as FaceSadSweatIconLightSharp, FaceSadSweatIconRegular as FaceSadSweatIconRegularSharp, FaceSadSweatIconSolid as FaceSadSweatIconSolidSharp, FaceSadSweatIconThin as FaceSadSweatIconThinSharp } from "../static/sharp/f.js";
import { FaceSadSweatIconLight as FaceSadSweatIconLightSharpDuotone, FaceSadSweatIconRegular as FaceSadSweatIconRegularSharpDuotone, FaceSadSweatIconSolid as FaceSadSweatIconSolidSharpDuotone, FaceSadSweatIconThin as FaceSadSweatIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSadSweatIconLightClassic,
    "regular": FaceSadSweatIconRegularClassic,
    "solid": FaceSadSweatIconSolidClassic,
    "thin": FaceSadSweatIconThinClassic,
  },
  "duotone": {
    "default": FaceSadSweatIconDefaultDuotone,
    "light": FaceSadSweatIconLightDuotone,
    "regular": FaceSadSweatIconRegularDuotone,
    "thin": FaceSadSweatIconThinDuotone,
  },
  "sharp": {
    "light": FaceSadSweatIconLightSharp,
    "regular": FaceSadSweatIconRegularSharp,
    "solid": FaceSadSweatIconSolidSharp,
    "thin": FaceSadSweatIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSadSweatIconLightSharpDuotone,
    "regular": FaceSadSweatIconRegularSharpDuotone,
    "solid": FaceSadSweatIconSolidSharpDuotone,
    "thin": FaceSadSweatIconThinSharpDuotone,
  },
};

export const FaceSadSweatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
