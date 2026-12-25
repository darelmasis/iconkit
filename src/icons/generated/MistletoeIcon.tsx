import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MistletoeIconLight as MistletoeIconLightClassic, MistletoeIconRegular as MistletoeIconRegularClassic, MistletoeIconSolid as MistletoeIconSolidClassic, MistletoeIconThin as MistletoeIconThinClassic } from "../static/classic/m.js";
import { MistletoeIconDefault as MistletoeIconDefaultDuotone, MistletoeIconLight as MistletoeIconLightDuotone, MistletoeIconRegular as MistletoeIconRegularDuotone, MistletoeIconThin as MistletoeIconThinDuotone } from "../static/duotone/m.js";
import { MistletoeIconLight as MistletoeIconLightSharp, MistletoeIconRegular as MistletoeIconRegularSharp, MistletoeIconSolid as MistletoeIconSolidSharp, MistletoeIconThin as MistletoeIconThinSharp } from "../static/sharp/m.js";
import { MistletoeIconLight as MistletoeIconLightSharpDuotone, MistletoeIconRegular as MistletoeIconRegularSharpDuotone, MistletoeIconSolid as MistletoeIconSolidSharpDuotone, MistletoeIconThin as MistletoeIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MistletoeIconLightClassic,
    "regular": MistletoeIconRegularClassic,
    "solid": MistletoeIconSolidClassic,
    "thin": MistletoeIconThinClassic,
  },
  "duotone": {
    "default": MistletoeIconDefaultDuotone,
    "light": MistletoeIconLightDuotone,
    "regular": MistletoeIconRegularDuotone,
    "thin": MistletoeIconThinDuotone,
  },
  "sharp": {
    "light": MistletoeIconLightSharp,
    "regular": MistletoeIconRegularSharp,
    "solid": MistletoeIconSolidSharp,
    "thin": MistletoeIconThinSharp,
  },
  "sharp-duotone": {
    "light": MistletoeIconLightSharpDuotone,
    "regular": MistletoeIconRegularSharpDuotone,
    "solid": MistletoeIconSolidSharpDuotone,
    "thin": MistletoeIconThinSharpDuotone,
  },
};

export const MistletoeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
