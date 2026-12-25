import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MedalIconLight as MedalIconLightClassic, MedalIconRegular as MedalIconRegularClassic, MedalIconSolid as MedalIconSolidClassic, MedalIconThin as MedalIconThinClassic } from "../static/classic/m.js";
import { MedalIconDefault as MedalIconDefaultDuotone, MedalIconLight as MedalIconLightDuotone, MedalIconRegular as MedalIconRegularDuotone, MedalIconThin as MedalIconThinDuotone } from "../static/duotone/m.js";
import { MedalIconLight as MedalIconLightSharp, MedalIconRegular as MedalIconRegularSharp, MedalIconSolid as MedalIconSolidSharp, MedalIconThin as MedalIconThinSharp } from "../static/sharp/m.js";
import { MedalIconLight as MedalIconLightSharpDuotone, MedalIconRegular as MedalIconRegularSharpDuotone, MedalIconSolid as MedalIconSolidSharpDuotone, MedalIconThin as MedalIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MedalIconLightClassic,
    "regular": MedalIconRegularClassic,
    "solid": MedalIconSolidClassic,
    "thin": MedalIconThinClassic,
  },
  "duotone": {
    "default": MedalIconDefaultDuotone,
    "light": MedalIconLightDuotone,
    "regular": MedalIconRegularDuotone,
    "thin": MedalIconThinDuotone,
  },
  "sharp": {
    "light": MedalIconLightSharp,
    "regular": MedalIconRegularSharp,
    "solid": MedalIconSolidSharp,
    "thin": MedalIconThinSharp,
  },
  "sharp-duotone": {
    "light": MedalIconLightSharpDuotone,
    "regular": MedalIconRegularSharpDuotone,
    "solid": MedalIconSolidSharpDuotone,
    "thin": MedalIconThinSharpDuotone,
  },
};

export const MedalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
