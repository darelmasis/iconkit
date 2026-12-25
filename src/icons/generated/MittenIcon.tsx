import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MittenIconLight as MittenIconLightClassic, MittenIconRegular as MittenIconRegularClassic, MittenIconSolid as MittenIconSolidClassic, MittenIconThin as MittenIconThinClassic } from "../static/classic/m.js";
import { MittenIconDefault as MittenIconDefaultDuotone, MittenIconLight as MittenIconLightDuotone, MittenIconRegular as MittenIconRegularDuotone, MittenIconThin as MittenIconThinDuotone } from "../static/duotone/m.js";
import { MittenIconLight as MittenIconLightSharp, MittenIconRegular as MittenIconRegularSharp, MittenIconSolid as MittenIconSolidSharp, MittenIconThin as MittenIconThinSharp } from "../static/sharp/m.js";
import { MittenIconLight as MittenIconLightSharpDuotone, MittenIconRegular as MittenIconRegularSharpDuotone, MittenIconSolid as MittenIconSolidSharpDuotone, MittenIconThin as MittenIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MittenIconLightClassic,
    "regular": MittenIconRegularClassic,
    "solid": MittenIconSolidClassic,
    "thin": MittenIconThinClassic,
  },
  "duotone": {
    "default": MittenIconDefaultDuotone,
    "light": MittenIconLightDuotone,
    "regular": MittenIconRegularDuotone,
    "thin": MittenIconThinDuotone,
  },
  "sharp": {
    "light": MittenIconLightSharp,
    "regular": MittenIconRegularSharp,
    "solid": MittenIconSolidSharp,
    "thin": MittenIconThinSharp,
  },
  "sharp-duotone": {
    "light": MittenIconLightSharpDuotone,
    "regular": MittenIconRegularSharpDuotone,
    "solid": MittenIconSolidSharpDuotone,
    "thin": MittenIconThinSharpDuotone,
  },
};

export const MittenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
