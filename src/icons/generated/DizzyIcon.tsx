import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DizzyIconLight as DizzyIconLightClassic, DizzyIconRegular as DizzyIconRegularClassic, DizzyIconSolid as DizzyIconSolidClassic, DizzyIconThin as DizzyIconThinClassic } from "../static/classic/d.js";
import { DizzyIconDefault as DizzyIconDefaultDuotone, DizzyIconLight as DizzyIconLightDuotone, DizzyIconRegular as DizzyIconRegularDuotone, DizzyIconThin as DizzyIconThinDuotone } from "../static/duotone/d.js";
import { DizzyIconLight as DizzyIconLightSharp, DizzyIconRegular as DizzyIconRegularSharp, DizzyIconSolid as DizzyIconSolidSharp, DizzyIconThin as DizzyIconThinSharp } from "../static/sharp/d.js";
import { DizzyIconLight as DizzyIconLightSharpDuotone, DizzyIconRegular as DizzyIconRegularSharpDuotone, DizzyIconSolid as DizzyIconSolidSharpDuotone, DizzyIconThin as DizzyIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DizzyIconLightClassic,
    "regular": DizzyIconRegularClassic,
    "solid": DizzyIconSolidClassic,
    "thin": DizzyIconThinClassic,
  },
  "duotone": {
    "default": DizzyIconDefaultDuotone,
    "light": DizzyIconLightDuotone,
    "regular": DizzyIconRegularDuotone,
    "thin": DizzyIconThinDuotone,
  },
  "sharp": {
    "light": DizzyIconLightSharp,
    "regular": DizzyIconRegularSharp,
    "solid": DizzyIconSolidSharp,
    "thin": DizzyIconThinSharp,
  },
  "sharp-duotone": {
    "light": DizzyIconLightSharpDuotone,
    "regular": DizzyIconRegularSharpDuotone,
    "solid": DizzyIconSolidSharpDuotone,
    "thin": DizzyIconThinSharpDuotone,
  },
};

export const DizzyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
