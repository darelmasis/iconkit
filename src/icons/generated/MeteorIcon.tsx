import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MeteorIconLight as MeteorIconLightClassic, MeteorIconRegular as MeteorIconRegularClassic, MeteorIconSolid as MeteorIconSolidClassic, MeteorIconThin as MeteorIconThinClassic } from "../static/classic/m.js";
import { MeteorIconDefault as MeteorIconDefaultDuotone, MeteorIconLight as MeteorIconLightDuotone, MeteorIconRegular as MeteorIconRegularDuotone, MeteorIconThin as MeteorIconThinDuotone } from "../static/duotone/m.js";
import { MeteorIconLight as MeteorIconLightSharp, MeteorIconRegular as MeteorIconRegularSharp, MeteorIconSolid as MeteorIconSolidSharp, MeteorIconThin as MeteorIconThinSharp } from "../static/sharp/m.js";
import { MeteorIconLight as MeteorIconLightSharpDuotone, MeteorIconRegular as MeteorIconRegularSharpDuotone, MeteorIconSolid as MeteorIconSolidSharpDuotone, MeteorIconThin as MeteorIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MeteorIconLightClassic,
    "regular": MeteorIconRegularClassic,
    "solid": MeteorIconSolidClassic,
    "thin": MeteorIconThinClassic,
  },
  "duotone": {
    "default": MeteorIconDefaultDuotone,
    "light": MeteorIconLightDuotone,
    "regular": MeteorIconRegularDuotone,
    "thin": MeteorIconThinDuotone,
  },
  "sharp": {
    "light": MeteorIconLightSharp,
    "regular": MeteorIconRegularSharp,
    "solid": MeteorIconSolidSharp,
    "thin": MeteorIconThinSharp,
  },
  "sharp-duotone": {
    "light": MeteorIconLightSharpDuotone,
    "regular": MeteorIconRegularSharpDuotone,
    "solid": MeteorIconSolidSharpDuotone,
    "thin": MeteorIconThinSharpDuotone,
  },
};

export const MeteorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
