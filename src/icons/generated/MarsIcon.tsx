import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MarsIconLight as MarsIconLightClassic, MarsIconRegular as MarsIconRegularClassic, MarsIconSolid as MarsIconSolidClassic, MarsIconThin as MarsIconThinClassic } from "../static/classic/m.js";
import { MarsIconDefault as MarsIconDefaultDuotone, MarsIconLight as MarsIconLightDuotone, MarsIconRegular as MarsIconRegularDuotone, MarsIconThin as MarsIconThinDuotone } from "../static/duotone/m.js";
import { MarsIconLight as MarsIconLightSharp, MarsIconRegular as MarsIconRegularSharp, MarsIconSolid as MarsIconSolidSharp, MarsIconThin as MarsIconThinSharp } from "../static/sharp/m.js";
import { MarsIconLight as MarsIconLightSharpDuotone, MarsIconRegular as MarsIconRegularSharpDuotone, MarsIconSolid as MarsIconSolidSharpDuotone, MarsIconThin as MarsIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MarsIconLightClassic,
    "regular": MarsIconRegularClassic,
    "solid": MarsIconSolidClassic,
    "thin": MarsIconThinClassic,
  },
  "duotone": {
    "default": MarsIconDefaultDuotone,
    "light": MarsIconLightDuotone,
    "regular": MarsIconRegularDuotone,
    "thin": MarsIconThinDuotone,
  },
  "sharp": {
    "light": MarsIconLightSharp,
    "regular": MarsIconRegularSharp,
    "solid": MarsIconSolidSharp,
    "thin": MarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": MarsIconLightSharpDuotone,
    "regular": MarsIconRegularSharpDuotone,
    "solid": MarsIconSolidSharpDuotone,
    "thin": MarsIconThinSharpDuotone,
  },
};

export const MarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
