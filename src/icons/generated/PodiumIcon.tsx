import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PodiumIconLight as PodiumIconLightClassic, PodiumIconRegular as PodiumIconRegularClassic, PodiumIconSolid as PodiumIconSolidClassic, PodiumIconThin as PodiumIconThinClassic } from "../static/classic/p.js";
import { PodiumIconDefault as PodiumIconDefaultDuotone, PodiumIconLight as PodiumIconLightDuotone, PodiumIconRegular as PodiumIconRegularDuotone, PodiumIconThin as PodiumIconThinDuotone } from "../static/duotone/p.js";
import { PodiumIconLight as PodiumIconLightSharp, PodiumIconRegular as PodiumIconRegularSharp, PodiumIconSolid as PodiumIconSolidSharp, PodiumIconThin as PodiumIconThinSharp } from "../static/sharp/p.js";
import { PodiumIconLight as PodiumIconLightSharpDuotone, PodiumIconRegular as PodiumIconRegularSharpDuotone, PodiumIconSolid as PodiumIconSolidSharpDuotone, PodiumIconThin as PodiumIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PodiumIconLightClassic,
    "regular": PodiumIconRegularClassic,
    "solid": PodiumIconSolidClassic,
    "thin": PodiumIconThinClassic,
  },
  "duotone": {
    "default": PodiumIconDefaultDuotone,
    "light": PodiumIconLightDuotone,
    "regular": PodiumIconRegularDuotone,
    "thin": PodiumIconThinDuotone,
  },
  "sharp": {
    "light": PodiumIconLightSharp,
    "regular": PodiumIconRegularSharp,
    "solid": PodiumIconSolidSharp,
    "thin": PodiumIconThinSharp,
  },
  "sharp-duotone": {
    "light": PodiumIconLightSharpDuotone,
    "regular": PodiumIconRegularSharpDuotone,
    "solid": PodiumIconSolidSharpDuotone,
    "thin": PodiumIconThinSharpDuotone,
  },
};

export const PodiumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
